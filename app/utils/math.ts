export const clamp = (value: number, min = 0, max = 1): number => Math.min(max, Math.max(min, value))

export const lerp = (start: number, end: number, ratio: number): number => start + (end - start) * ratio
