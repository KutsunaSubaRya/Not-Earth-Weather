import type { DailyWeather } from '../../shared/types/weather'

export default defineEventHandler((event): Promise<DailyWeather> => {
  setResponseHeader(event, 'Cache-Control', 'no-cache')
  return getDailyWeather()
})
