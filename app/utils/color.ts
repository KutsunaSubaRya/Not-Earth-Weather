import { clamp, lerp } from './math'

export type RgbColor = [red: number, green: number, blue: number]

const mixColors = (start: RgbColor, end: RgbColor, ratio: number): RgbColor => [
  lerp(start[0], end[0], ratio),
  lerp(start[1], end[1], ratio),
  lerp(start[2], end[2], ratio)
]

export const sampleGradient = (colors: RgbColor[], position: number): RgbColor => {
  const scaledPosition = clamp(position) * (colors.length - 1)
  const index = Math.min(Math.floor(scaledPosition), colors.length - 2)
  return mixColors(colors[index]!, colors[index + 1]!, scaledPosition - index)
}

export const toCssColor = (color: RgbColor): string => `rgb(${color.map(Math.round).join(' ')})`
