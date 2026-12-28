import { registerEndpoint } from '@nuxt/test-utils/runtime'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createWeather } from '../fixtures/weather'

const CACHE_KEY = 'solar-weather:v4'
const respondWeather = vi.fn()

registerEndpoint('/api/weather', () => respondWeather())

const getReport = (planetId: string) => useSolarWeather().reports.value.find(({ planet }) => planet.id === planetId)!

beforeEach(() => {
  localStorage.clear()
  clearNuxtState()
  respondWeather.mockReset().mockImplementation(() => createWeather(Date.now()))
})
afterEach(() => {
  vi.restoreAllMocks()
})

describe('useSolarWeather', () => {
  it('首次載入時請求資料並寫入快取', async () => {
    const { loadWeather, weather, isLoading } = useSolarWeather()
    expect(isLoading.value).toBe(true)
    await loadWeather()
    expect(respondWeather).toHaveBeenCalledTimes(1)
    expect(isLoading.value).toBe(false)
    expect(JSON.parse(localStorage.getItem(CACHE_KEY)!)).toEqual(weather.value)
  })

  it('快取未過期時不發出請求', async () => {
    localStorage.setItem(CACHE_KEY, JSON.stringify(createWeather(Date.now())))
    await useSolarWeather().loadWeather()
    expect(respondWeather).not.toHaveBeenCalled()
  })

  it('快取過期或損毀時重新請求', async () => {
    localStorage.setItem(CACHE_KEY, JSON.stringify(createWeather(0)))
    await useSolarWeather().loadWeather()
    localStorage.setItem(CACHE_KEY, '{')
    await useSolarWeather().loadWeather()
    expect(respondWeather).toHaveBeenCalledTimes(2)
  })

  it('以 API 數值覆蓋備援值，並產生 15 日預報', async () => {
    await useSolarWeather().loadWeather()
    const { planet, temperature, days } = getReport('mars')
    expect(planet.physics).toEqual({ avgTemp: 200, gravity: 3.5, sideralRotation: 24 })
    expect(temperature).toBe(-73)
    expect(days).toHaveLength(15)
    expect(getReport('sun').label).toBe('太陽風暴')
  })

  it('以 API 數值覆蓋系外行星的備援值', async () => {
    await useSolarWeather().loadWeather()
    expect(getReport('k2-18-b').planet.physics).toEqual({ avgTemp: 290, gravity: 15, orbitalPeriod: 33, distance: 124 })
  })

  it('API 回傳 0 代表沒有資料，保留備援值', async () => {
    const weather = createWeather(Date.now())
    weather.bodies!.data = [{ id: 'titan', avgTemp: 0, gravity: 0, sideralRotation: 382.8 }]
    respondWeather.mockReturnValue(weather)
    await useSolarWeather().loadWeather()
    expect(getReport('titan').planet.physics).toEqual({ avgTemp: 94, gravity: 1.35, sideralRotation: 382.8 })
  })

  it('請求失敗時仍以備援值顯示預報', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    respondWeather.mockImplementation(() => {
      throw new Error('unavailable')
    })
    await useSolarWeather().loadWeather()
    expect(warn).toHaveBeenCalled()
    expect(useSolarWeather().isLoading.value).toBe(false)
    expect(getReport('mars').temperature).toBe(-63)
    expect(getReport('mars').days).toHaveLength(15)
  })
})
