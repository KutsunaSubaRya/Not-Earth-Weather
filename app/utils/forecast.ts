import type { SolarStatus } from '#shared/types/weather'
import type { PlanetConfig, WeatherCondition } from '~/types/planet'
import { lerp } from './math'
import { hashText } from './hash'

export interface ForecastDay {
  key: string
  weekday: string
  date: string
  label: string
  icon: string
  chance: number | null
  low: number
  high: number
}

const ABSOLUTE_ZERO = -273.15
const FORECAST_LENGTH = 15
const WEEKDAYS = ['週日', '週一', '週二', '週三', '週四', '週五', '週六']

export const getAverageTemperature = ({ physics }: PlanetConfig): number => Math.round(physics.avgTemp + ABSOLUTE_ZERO)

export const formatTemperature = (temperature: number): string => `${Math.round(temperature)}°`.replace('-', '−')

const pickCondition = (conditions: WeatherCondition[], ratio: number): WeatherCondition => {
  const totalWeight = conditions.reduce((sum, { weight }) => sum + weight, 0)
  let remainingWeight = ratio * totalWeight
  return conditions.find(({ weight }) => (remainingWeight -= weight) < 0) ?? conditions[0]!
}

const pickChance = ({ chanceRange }: WeatherCondition, ratio: number): number | null =>
  chanceRange ? Math.round(lerp(chanceRange[0], chanceRange[1], ratio) / 5) * 5 : null

const getTemperatureDrift = (planetId: string, dayNumber: number): number => {
  const getDailyDrift = (day: number): number => hashText(`${planetId}:t:${day}`) * 2 - 1
  return getDailyDrift(dayNumber) * 0.5 + (getDailyDrift(dayNumber - 1) + getDailyDrift(dayNumber + 1)) * 0.25
}

const buildForecastDay = (planet: PlanetConfig, dayNumber: number, isToday: boolean, solarStatus?: SolarStatus): ForecastDay => {
  const { id, conditions, dayOffset, nightOffset, volatility } = planet
  const averageTemperature = getAverageTemperature(planet)
  const date = new Date(dayNumber * DAY_IN_MS)
  const condition = pickCondition(conditions, hashText(`${id}:c:${dayNumber}`))
  const { label, icon, tempShift = 0 } = solarStatus ?? condition
  const shift = getTemperatureDrift(id, dayNumber) * volatility + tempShift
  const spread = (hashText(`${id}:s:${dayNumber}`) - 0.5) * volatility * 0.6
  const low = Math.max(Math.round(averageTemperature + nightOffset + shift - spread), Math.ceil(ABSOLUTE_ZERO))
  const high = Math.max(Math.round(averageTemperature + dayOffset + shift + spread), low + 1)

  return {
    key: date.toISOString().slice(0, 10),
    weekday: isToday ? '今天' : WEEKDAYS[date.getUTCDay()]!,
    date: `${date.getUTCMonth() + 1}/${date.getUTCDate()}`,
    label,
    icon,
    chance: solarStatus ? null : pickChance(condition, hashText(`${id}:p:${dayNumber}`)),
    low,
    high
  }
}

export const buildForecast = (planet: PlanetConfig, startDate: string, solarStatus?: SolarStatus): ForecastDay[] => {
  const firstDayNumber = Date.parse(startDate) / DAY_IN_MS
  return Array.from({ length: FORECAST_LENGTH }, (_, index) => {
    const isToday = index === 0
    return buildForecastDay(planet, firstDayNumber + index, isToday, isToday && planet.id === 'sun' ? solarStatus : undefined)
  })
}
