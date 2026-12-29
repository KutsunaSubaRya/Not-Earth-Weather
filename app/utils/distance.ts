import type { PlanetConfig } from '~/types/planet'

export const describeDistance = ({ physics: { distance } }: PlanetConfig): string | null => {
  if (!distance) return null
  return `${distance < 10 ? distance.toFixed(1) : Math.round(distance).toLocaleString('en-US')} 光年外`
}
