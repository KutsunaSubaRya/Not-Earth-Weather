import type { BodyPhysics, DailySnapshot, DailyWeather, SolarStatus } from '../../shared/types/weather'
import { planets } from '../../app/data/planetsFallback'
import { convertExoplanet, type ExoplanetRecord } from './exoplanets'
import { summarizeSolarActivity, type CoronalMassEjection, type SolarFlare } from './solarActivity'

interface DailyFile {
  bodies?: DailySnapshot<BodyPhysics[]>
  exoplanets?: DailySnapshot<ExoplanetRecord[]>
  flares?: DailySnapshot<SolarFlare[]>
  ejections?: DailySnapshot<CoronalMassEjection[]>
}

const DAILY_FILE_PATTERN = /^\d{4}-\d{2}-\d{2}\.json$/
const planetApiIds = new Set(planets.map(({ apiId }) => apiId))

const readLatestFile = async (): Promise<DailyFile> => {
  const storage = useStorage('weather')
  const fileNames = await storage.getKeys()
  const latestFileName = fileNames.filter(fileName => DAILY_FILE_PATTERN.test(fileName)).sort().at(-1)
  if (!latestFileName) return {}
  return await storage.getItem<DailyFile>(latestFileName) ?? {}
}

const selectPlanetBodies = ({ bodies }: DailyFile): DailySnapshot<BodyPhysics[]> | null => {
  if (!bodies) return null
  return { ...bodies, data: bodies.data.filter(({ id }) => planetApiIds.has(id)) }
}

const createExoplanetSnapshot = ({ exoplanets }: DailyFile): DailySnapshot<BodyPhysics[]> | null => {
  if (!exoplanets) return null
  return { ...exoplanets, data: exoplanets.data.map(convertExoplanet) }
}

const createSolarSnapshot = ({ flares, ejections }: DailyFile): DailySnapshot<SolarStatus> | null => {
  if (!flares || !ejections) return null
  return {
    updatedAt: Math.min(flares.updatedAt, ejections.updatedAt),
    data: summarizeSolarActivity(flares.data, ejections.data)
  }
}

export const getDailyWeather = async (): Promise<DailyWeather> => {
  const latestFile = await readLatestFile()
  return {
    bodies: selectPlanetBodies(latestFile),
    exoplanets: createExoplanetSnapshot(latestFile),
    solar: createSolarSnapshot(latestFile)
  }
}
