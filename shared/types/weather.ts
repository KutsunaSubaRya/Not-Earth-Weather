export interface Physics {
  avgTemp: number
  gravity: number
  sideralRotation?: number
  orbitalPeriod?: number
  distance?: number
}

export interface BodyPhysics extends Physics {
  id: string
}

export interface SolarStatus {
  label: string
  icon: string
  detail: string
  tempShift: number
}

export interface DailySnapshot<T> {
  updatedAt: number
  data: T
}

export interface DailyWeather {
  bodies: DailySnapshot<BodyPhysics[]> | null
  exoplanets: DailySnapshot<BodyPhysics[]> | null
  solar: DailySnapshot<SolarStatus> | null
}
