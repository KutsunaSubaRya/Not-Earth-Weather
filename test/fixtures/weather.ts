import type { DailyWeather, SolarStatus } from '../../shared/types/weather'

export const UPDATE_TIME = Date.parse('2026-12-27T06:00:00+08:00')

export const solarStatus: SolarStatus = {
  label: '太陽風暴',
  icon: 'i-lucide-zap',
  detail: '近三日有 1 次閃焰，最強 X1.0；無日冕物質拋射。',
  tempShift: 18
}

export const createWeather = (updatedAt = UPDATE_TIME): DailyWeather => ({
  bodies: { updatedAt, data: [{ id: 'mars', avgTemp: 200, gravity: 3.5, sideralRotation: 24 }] },
  exoplanets: { updatedAt, data: [{ id: 'K2-18 b', avgTemp: 290, gravity: 15, orbitalPeriod: 33, distance: 124 }] },
  solar: { updatedAt, data: solarStatus }
})
