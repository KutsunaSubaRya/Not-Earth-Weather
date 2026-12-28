import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getForecastDate, isWeatherFresh } from '../../shared/utils/dailyWeather'
import { createWeather, UPDATE_TIME } from '../fixtures/weather'

describe('每日 6:00（UTC+8）更新', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it.each([
    ['2026-12-27T05:59:59+08:00', '2026-12-26'],
    ['2026-12-27T06:00:00+08:00', '2026-12-27'],
    ['2026-12-28T00:30:00+08:00', '2026-12-27']
  ])('%s 的預報日期為 %s', (now, expectedDate) => {
    vi.setSystemTime(new Date(now))
    expect(getForecastDate()).toBe(expectedDate)
  })

  it('當日更新後的資料視為最新，隔天 6:00 過期', () => {
    vi.setSystemTime(new Date('2026-12-28T05:59:59+08:00'))
    expect(isWeatherFresh(createWeather())).toBe(true)
    vi.setSystemTime(new Date('2026-12-28T06:00:00+08:00'))
    expect(isWeatherFresh(createWeather())).toBe(false)
  })

  it('缺少任一來源時視為過期', () => {
    vi.setSystemTime(UPDATE_TIME)
    expect(isWeatherFresh({ ...createWeather(), bodies: null })).toBe(false)
    expect(isWeatherFresh({ ...createWeather(), exoplanets: null })).toBe(false)
    expect(isWeatherFresh({ ...createWeather(), solar: null })).toBe(false)
  })
})
