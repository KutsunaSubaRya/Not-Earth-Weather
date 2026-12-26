<script setup lang="ts">
import type { PlanetTheme } from '~/types/planet'
import type { ParticleSystem } from '~/utils/particles'

const MAX_PIXEL_RATIO = 2
const MAX_ELAPSED_SECONDS = 0.05

const props = defineProps<{ theme: PlanetTheme }>()
const canvasElement = ref<HTMLCanvasElement>()
let context: CanvasRenderingContext2D | null = null
let particleSystem: ParticleSystem | null = null
let animationFrame = 0
let previousTime = 0
let isMotionReduced = false

const drawFrame = (time: number): void => {
  const elapsedSeconds = Math.min((time - previousTime) / 1000, MAX_ELAPSED_SECONDS)
  previousTime = time
  particleSystem?.draw(window.innerWidth, window.innerHeight, time, elapsedSeconds)
}

const animate = (time: number): void => {
  drawFrame(time)
  animationFrame = requestAnimationFrame(animate)
}

const drawStillFrame = (): void => {
  if (isMotionReduced) drawFrame(previousTime)
}

const resetParticles = (): void => {
  if (!context) return
  particleSystem = createParticleSystem(context, props.theme.particle, props.theme.glow)
  drawStillFrame()
}

const handleResize = (): void => {
  if (!canvasElement.value || !context) return
  const pixelRatio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO)
  canvasElement.value.width = window.innerWidth * pixelRatio
  canvasElement.value.height = window.innerHeight * pixelRatio
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
  drawStillFrame()
}

watch(() => props.theme.particle + props.theme.glow, resetParticles)

onMounted(() => {
  context = canvasElement.value?.getContext('2d') ?? null
  isMotionReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  handleResize()
  resetParticles()
  window.addEventListener('resize', handleResize)
  if (!isMotionReduced) animationFrame = requestAnimationFrame(animate)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(animationFrame)
  window.removeEventListener('resize', handleResize)
})
</script>

<template>
  <canvas ref="canvasElement" aria-hidden="true" class="absolute inset-0 size-full" />
</template>
