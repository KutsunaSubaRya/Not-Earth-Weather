import type { SolarStatus } from '../../shared/types/weather'

export interface SolarFlare {
  classType: string
}

export interface CoronalMassEjection {
  cmeAnalyses: { isMostAccurate: boolean, speed: number }[] | null
}

const FLARE_CLASS_SCALE: Record<string, number> = { C: 1, M: 10, X: 100 }
const STORM_FLARE_STRENGTH = 50
const STORM_EJECTION_SPEED = 1000

const getFlareStrength = ({ classType }: SolarFlare): number =>
  (FLARE_CLASS_SCALE[classType.charAt(0)] ?? 0) * (Number.parseFloat(classType.slice(1)) || 1)

const getEjectionSpeed = ({ cmeAnalyses }: CoronalMassEjection): number => {
  const analysis = cmeAnalyses?.find(({ isMostAccurate }) => isMostAccurate) ?? cmeAnalyses?.[0]
  return analysis?.speed ?? 0
}

const describeFlares = (flares: SolarFlare[], strongestFlare?: SolarFlare): string =>
  strongestFlare ? `有 ${flares.length} 次閃焰，最強 ${strongestFlare.classType}` : '無顯著閃焰'

const describeEjections = (ejections: CoronalMassEjection[], topSpeed: number): string => {
  if (!ejections.length) return '無日冕物質拋射'
  const speedText = topSpeed ? `，最快每秒 ${Math.round(topSpeed)} 公里` : ''
  return `有 ${ejections.length} 次日冕物質拋射${speedText}`
}

export const summarizeSolarActivity = (flares: SolarFlare[], ejections: CoronalMassEjection[]): SolarStatus => {
  const strongestFlare = flares.toSorted((a, b) => getFlareStrength(b) - getFlareStrength(a))[0]
  const topSpeed = Math.max(0, ...ejections.map(getEjectionSpeed))
  const detail = `近三日${describeFlares(flares, strongestFlare)}；${describeEjections(ejections, topSpeed)}。`
  const isStorm = topSpeed >= STORM_EJECTION_SPEED
    || (strongestFlare !== undefined && getFlareStrength(strongestFlare) >= STORM_FLARE_STRENGTH)

  if (isStorm) return { label: '太陽風暴', icon: 'i-lucide-zap', detail, tempShift: 18 }
  if (ejections.length) return { label: '日冕物質拋射', icon: 'i-lucide-orbit', detail, tempShift: 12 }
  if (strongestFlare) return { label: '太陽閃焰', icon: 'i-lucide-flame', detail, tempShift: 6 }
  return { label: '光球層烈焰', icon: 'i-lucide-sun', detail, tempShift: 0 }
}
