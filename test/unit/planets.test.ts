import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { planets } from '../../app/data/planetsFallback'

describe('星球設定', () => {
  it('收錄 12 顆不重複的星球，且不包含地球', () => {
    const planetIds = planets.map(({ id }) => id)
    expect(new Set(planetIds).size).toBe(12)
    expect(planetIds).not.toContain('earth')
  })

  it.each(planets.map(planet => [planet.name, planet] as const))('%s 的設定完整', (_name, planet) => {
    const { id, physics, dayOffset, nightOffset, conditions, atmosphere, theme } = planet
    const atmosphereTotal = atmosphere.reduce((total, { percent }) => total + percent, 0)
    expect(existsSync(`public/planets/${id}.svg`)).toBe(true)
    expect(physics.avgTemp).toBeGreaterThan(0)
    expect(physics.gravity).toBeGreaterThan(0)
    expect(physics.sideralRotation).not.toBe(0)
    expect(dayOffset).toBeGreaterThan(nightOffset)
    expect(conditions.every(({ weight }) => weight > 0)).toBe(true)
    expect(atmosphereTotal).toBeCloseTo(100, 0)
    expect(theme.sky).toHaveLength(3)
  })
})
