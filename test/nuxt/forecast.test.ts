import { describe, expect, it } from 'vitest'
import { planets } from '~/data/planetsFallback'
import type { PlanetConfig } from '~/types/planet'
import { solarStatus } from '../fixtures/weather'

const START_DATE = '2026-12-27'

const getPlanet = (planetId: string): PlanetConfig => planets.find(({ id }) => id === planetId)!

describe('溫度換算與格式', () => {
  it('將克耳文換算為攝氏整數', () => {
    expect(getAverageTemperature(getPlanet('mars'))).toBe(-63)
    expect(getAverageTemperature(getPlanet('pluto'))).toBe(-229)
  })

  it('使用負號與度數符號', () => {
    expect(formatTemperature(-228.6)).toBe('−229°')
    expect(formatTemperature(464)).toBe('464°')
  })
})

describe('buildForecast', () => {
  it('產生從指定日期開始的連續 15 天', () => {
    const forecast = buildForecast(getPlanet('mars'), START_DATE)
    expect(forecast).toHaveLength(15)
    expect(forecast[0]).toMatchObject({ key: '2026-12-27', weekday: '今天', date: '12/27' })
    expect(forecast[1]).toMatchObject({ weekday: '週一', date: '12/28' })
    expect(forecast[14]).toMatchObject({ key: '2027-01-10', date: '1/10' })
  })

  it('同一天的結果固定，隔天沿用相同的預報', () => {
    const forecast = buildForecast(getPlanet('mars'), START_DATE)
    const nextDayForecast = buildForecast(getPlanet('mars'), '2026-12-28')
    expect(buildForecast(getPlanet('mars'), START_DATE)).toEqual(forecast)
    expect({ ...nextDayForecast[0], weekday: '週一' }).toEqual(forecast[1])
  })

  it.each(planets.map(planet => [planet.name, planet] as const))('%s 的溫度與機率在合理範圍', (_name, planet) => {
    for (const { low, high, chance } of buildForecast(planet, START_DATE)) {
      expect(low).toBeGreaterThanOrEqual(-273)
      expect(high).toBeGreaterThan(low)
      if (chance !== null) expect(chance).toBeGreaterThanOrEqual(0)
      if (chance !== null) expect(chance).toBeLessThanOrEqual(100)
    }
  })

  it('太陽只有今天採用實際觀測', () => {
    const forecast = buildForecast(getPlanet('sun'), START_DATE)
    const observedForecast = buildForecast(getPlanet('sun'), START_DATE, solarStatus)
    expect(observedForecast[0]).toMatchObject({ label: '太陽風暴', icon: 'i-lucide-zap', chance: null })
    expect(observedForecast.slice(1)).toEqual(forecast.slice(1))
  })

  it('其他星球不受太陽觀測影響', () => {
    expect(buildForecast(getPlanet('mars'), START_DATE, solarStatus)).toEqual(buildForecast(getPlanet('mars'), START_DATE))
  })
})
