import type { BodyPhysics, DailyWeather, Physics } from '#shared/types/weather'
import { planets as fallbackPlanets } from '~/data/planetsFallback'
import type { PlanetConfig } from '~/types/planet'
import type { ForecastDay } from '~/utils/forecast'

export interface PlanetReport {
  planet: PlanetConfig
  days: ForecastDay[]
  temperature: number
  label: string
  icon: string
}

const CACHE_KEY = 'solar-weather:v4'

const readCachedWeather = (): DailyWeather | null => {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY) ?? 'null')
  } catch {
    return null
  }
}

const cacheWeather = (weather: DailyWeather): void => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(weather))
  } catch (error) {
    console.warn('[SolarWeather] 無法寫入快取', error)
  }
}

const createReport = (planet: PlanetConfig, days: ForecastDay[]): PlanetReport => {
  const averageTemperature = getAverageTemperature(planet)
  const today = days[0]
  const { label, icon } = today ?? planet.conditions[0]!
  const temperature = today ? clamp(averageTemperature, today.low, today.high) : averageTemperature
  return { planet, days, label, icon, temperature }
}

const mergePhysics = (fallback: Physics, measured?: BodyPhysics): Physics => {
  if (!measured) return fallback
  const { id, ...measurements } = measured
  const availableMeasurements = Object.fromEntries(Object.entries(measurements).filter(([, value]) => value))
  return { ...fallback, ...availableMeasurements }
}

export const useSolarWeather = () => {
  const weather = useState<DailyWeather | null>('daily-weather', () => null)
  const forecastDate = useState<string | null>('forecast-date', () => null)
  const isLoading = useState<boolean>('weather-loading', () => true)

  const loadWeather = async (): Promise<void> => {
    const cachedWeather = readCachedWeather()
    weather.value = cachedWeather
    forecastDate.value = getForecastDate()

    if (!cachedWeather || !isWeatherFresh(cachedWeather)) {
      try {
        const latestWeather = await $fetch<DailyWeather>('/api/weather')
        weather.value = latestWeather
        cacheWeather(latestWeather)
      } catch (error) {
        console.warn('[SolarWeather] 無法取得今日資料，改用備援資料', error)
      }
    }
    isLoading.value = false
  }

  const planets = computed<PlanetConfig[]>(() => {
    const bodies = [weather.value?.bodies, weather.value?.exoplanets].flatMap(snapshot => snapshot?.data ?? [])
    const physicsById = new Map(bodies.map(body => [body.id, body]))
    return fallbackPlanets.map(planet => ({
      ...planet,
      physics: mergePhysics(planet.physics, physicsById.get(planet.apiId))
    }))
  })

  const reports = computed<PlanetReport[]>(() => planets.value.map((planet) => {
    const days = forecastDate.value ? buildForecast(planet, forecastDate.value, weather.value?.solar?.data) : []
    return createReport(planet, days)
  }))

  return { weather, reports, isLoading, loadWeather }
}
