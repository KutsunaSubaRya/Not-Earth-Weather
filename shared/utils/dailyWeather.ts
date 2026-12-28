import type { DailyWeather } from '../types/weather'

const HOUR_IN_MS = 3_600_000
const TAIPEI_UTC_OFFSET = 8 * HOUR_IN_MS
const DAILY_UPDATE_TIME = 6 * HOUR_IN_MS

export const DAY_IN_MS = 24 * HOUR_IN_MS

const getLatestUpdateTime = (): number => {
  const updateOffset = TAIPEI_UTC_OFFSET - DAILY_UPDATE_TIME
  return Math.floor((Date.now() + updateOffset) / DAY_IN_MS) * DAY_IN_MS - updateOffset
}

export const getForecastDate = (): string =>
  new Date(getLatestUpdateTime() + TAIPEI_UTC_OFFSET).toISOString().slice(0, 10)

export const isWeatherFresh = ({ bodies, exoplanets, solar }: DailyWeather): boolean => {
  const latestUpdateTime = getLatestUpdateTime()
  return [bodies, exoplanets, solar].every(snapshot => snapshot !== null && snapshot.updatedAt >= latestUpdateTime)
}
