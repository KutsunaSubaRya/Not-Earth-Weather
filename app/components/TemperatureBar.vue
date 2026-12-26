<script setup lang="ts">
interface TemperatureStop {
  temperature: number
  color: RgbColor
}

const MIN_SEGMENT_WIDTH = 0.06
const RELATIVE_COLOR_SHIFT = 0.3
const GRADIENT_SAMPLES = [0, 0.25, 0.5, 0.75, 1]

const temperatureStops: TemperatureStop[] = [
  { temperature: -240, color: [139, 116, 240] },
  { temperature: -150, color: [84, 136, 246] },
  { temperature: -30, color: [78, 200, 240] },
  { temperature: 8, color: [122, 218, 158] },
  { temperature: 27, color: [245, 214, 78] },
  { temperature: 120, color: [250, 156, 62] },
  { temperature: 460, color: [242, 88, 58] },
  { temperature: 5600, color: [255, 62, 72] }
]
const stopColors = temperatureStops.map(({ color }) => color)

const props = defineProps<{
  low: number
  high: number
  min: number
  max: number
  current?: number
}>()

const getBarPosition = (temperature: number): number =>
  clamp((temperature - props.min) / Math.max(props.max - props.min, 1))

const getColorPosition = (temperature: number): number => {
  const nextIndex = temperatureStops.findIndex(stop => temperature <= stop.temperature)
  if (nextIndex === 0) return 0
  if (nextIndex === -1) return 1
  const previousStop = temperatureStops[nextIndex - 1]!
  const nextStop = temperatureStops[nextIndex]!
  const ratio = (temperature - previousStop.temperature) / (nextStop.temperature - previousStop.temperature)
  return (nextIndex - 1 + ratio) / (temperatureStops.length - 1)
}

const getTemperatureColor = (temperature: number): string => {
  const relativeShift = (getBarPosition(temperature) - 0.5) * RELATIVE_COLOR_SHIFT
  return toCssColor(sampleGradient(stopColors, getColorPosition(temperature) + relativeShift))
}

const segmentStyle = computed(() => {
  const start = getBarPosition(props.low)
  const width = Math.max(getBarPosition(props.high) - start, MIN_SEGMENT_WIDTH)
  const colors = GRADIENT_SAMPLES.map(ratio => getTemperatureColor(lerp(props.low, props.high, ratio)))
  return {
    left: `${Math.min(start, 1 - width) * 100}%`,
    width: `${width * 100}%`,
    backgroundImage: `linear-gradient(to right, ${colors.join(', ')})`
  }
})

const markerStyle = computed(() => {
  if (props.current === undefined) return null
  return { left: `clamp(4px, ${getBarPosition(props.current) * 100}%, calc(100% - 4px))` }
})
</script>

<template>
  <div class="relative h-1.5 rounded-full bg-black/25" aria-hidden="true">
    <div class="absolute inset-y-0 rounded-full" :style="segmentStyle" />
    <div
      v-if="markerStyle"
      class="absolute top-1/2 size-2 -translate-1/2 rounded-full bg-white ring-3 ring-black/35"
      :style="markerStyle"
    />
  </div>
</template>
