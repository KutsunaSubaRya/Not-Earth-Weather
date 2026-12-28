import { afterEach, describe, expect, it, vi } from 'vitest'
import handleWeatherRequest from '../../server/api/weather.get'
import { getDailyWeather } from '../../server/utils/dailyWeather'

const mars = { id: 'mars', avgTemp: 210, gravity: 3.71, sideralRotation: 24.6 }

const stubStorage = (files: Record<string, unknown>): void => {
  vi.stubGlobal('useStorage', () => ({
    getKeys: async () => Object.keys(files),
    getItem: async (fileName: string) => files[fileName] ?? null
  }))
}

vi.hoisted(() => {
  Object.assign(globalThis, { defineEventHandler: (handler: unknown) => handler })
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('getDailyWeather', () => {
  it('沒有檔案時回傳空資料', async () => {
    stubStorage({})
    expect(await getDailyWeather()).toEqual({ bodies: null, exoplanets: null, solar: null })
  })

  it('讀取日期最新的檔案，忽略其他檔案', async () => {
    stubStorage({
      '2026-12-27.json': { bodies: { updatedAt: 2, data: [mars] } },
      '2026-12-26.json': { bodies: { updatedAt: 1, data: [] } },
      'bodies.json': { bodies: { updatedAt: 3, data: [] } }
    })
    expect(await getDailyWeather()).toEqual({ bodies: { updatedAt: 2, data: [mars] }, exoplanets: null, solar: null })
  })

  it('只保留網站收錄的星球', async () => {
    stubStorage({ '2026-12-27.json': { bodies: { updatedAt: 1, data: [mars, { ...mars, id: 'terre' }, { ...mars, id: 'io' }] } } })
    const { bodies } = await getDailyWeather()
    expect(bodies?.data).toEqual([mars])
  })

  it('將系外行星換算為網站使用的單位', async () => {
    const record = { pl_name: 'K2-18 b', pl_eqt: 284, pl_rade: 2, pl_bmasse: 8, pl_orbper: 32.9, sy_dist: 10 }
    stubStorage({ '2026-12-27.json': { exoplanets: { updatedAt: 1, data: [record] } } })
    const { exoplanets } = await getDailyWeather()
    expect(exoplanets?.updatedAt).toBe(1)
    expect(exoplanets?.data[0]).toMatchObject({ id: 'K2-18 b', avgTemp: 284, orbitalPeriod: 32.9 })
    expect(exoplanets?.data[0]?.gravity).toBeCloseTo(19.61, 2)
    expect(exoplanets?.data[0]?.distance).toBeCloseTo(32.62, 2)
  })

  it('系外行星缺少的數值以 0 表示', async () => {
    const record = { pl_name: 'K2-18 b', pl_eqt: null, pl_rade: null, pl_bmasse: 8, pl_orbper: null, sy_dist: null }
    stubStorage({ '2026-12-27.json': { exoplanets: { updatedAt: 1, data: [record] } } })
    const { exoplanets } = await getDailyWeather()
    expect(exoplanets?.data).toEqual([{ id: 'K2-18 b', avgTemp: 0, gravity: 0, orbitalPeriod: 0, distance: 0 }])
  })

  it('太陽活動採用兩個來源中較舊的更新時間', async () => {
    stubStorage({ '2026-12-27.json': { flares: { updatedAt: 20, data: [{ classType: 'X2.0' }] }, ejections: { updatedAt: 10, data: [] } } })
    const { solar } = await getDailyWeather()
    expect(solar).toMatchObject({ updatedAt: 10, data: { label: '太陽風暴' } })
  })
})

describe('GET /api/weather', () => {
  it('回傳當日資料並要求瀏覽器重新驗證', async () => {
    const setHeader = vi.fn()
    stubStorage({})
    vi.stubGlobal('setResponseHeader', setHeader)
    vi.stubGlobal('getDailyWeather', getDailyWeather)
    const event = {} as Parameters<typeof handleWeatherRequest>[0]
    expect(await handleWeatherRequest(event)).toEqual({ bodies: null, exoplanets: null, solar: null })
    expect(setHeader).toHaveBeenCalledWith(event, 'Cache-Control', 'no-cache')
  })
})
