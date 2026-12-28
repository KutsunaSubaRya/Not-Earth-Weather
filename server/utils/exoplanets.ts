import type { BodyPhysics } from '../../shared/types/weather'

export interface ExoplanetRecord {
  pl_name: string
  pl_eqt: number | null
  pl_rade: number | null
  pl_bmasse: number | null
  pl_orbper: number | null
  sy_dist: number | null
}

const EARTH_GRAVITY = 9.80665
const LIGHT_YEARS_PER_PARSEC = 3.26156

const getSurfaceGravity = ({ pl_bmasse: mass, pl_rade: radius }: ExoplanetRecord): number =>
  mass && radius ? EARTH_GRAVITY * mass / radius ** 2 : 0

export const convertExoplanet = (record: ExoplanetRecord): BodyPhysics => ({
  id: record.pl_name,
  avgTemp: record.pl_eqt ?? 0,
  gravity: getSurfaceGravity(record),
  orbitalPeriod: record.pl_orbper ?? 0,
  distance: (record.sy_dist ?? 0) * LIGHT_YEARS_PER_PARSEC
})
