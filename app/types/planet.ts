import type { Physics } from '#shared/types/weather'

export type Particle = 'embers' | 'stars' | 'acid' | 'dust' | 'storm' | 'haze' | 'diamonds' | 'snow'

export interface WeatherCondition {
  label: string
  icon: string
  weight: number
  chanceRange?: [min: number, max: number]
  tempShift?: number
}

export interface PlanetTheme {
  sky: [top: string, middle: string, bottom: string]
  glow: string
  particle: Particle
  hasRing?: boolean
}

export interface PlanetConfig {
  id: string
  apiId: string
  name: string
  landmark: string
  physics: Physics
  dayOffset: number
  nightOffset: number
  volatility: number
  atmosphere: { name: string, percent: number }[]
  atmosphereNote: string
  badges: string[]
  chanceLabel: string
  conditions: WeatherCondition[]
  summary: string
  warning: { title: string, text: string }
  theme: PlanetTheme
}
