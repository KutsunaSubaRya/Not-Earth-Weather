import type { PlanetConfig } from '~/types/planet'

export const describeDistance = ({ physics }: PlanetConfig): string | null =>
  physics.distance ? `${Math.round(physics.distance)} 光年外` : null
