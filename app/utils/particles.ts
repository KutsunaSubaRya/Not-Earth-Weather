import type { Particle } from '~/types/planet'
import { lerp } from './math'

interface ParticleStyle {
  shape: 'dot' | 'streak' | 'cloud'
  count: number
  velocityX: number
  velocityY: number
  sizeRange: [min: number, max: number]
  opacity: number
  streakDuration?: number
  isTwinkling?: boolean
}

interface ParticleState {
  x: number
  y: number
  size: number
  depth: number
  phase: number
}

export interface ParticleSystem {
  draw: (width: number, height: number, time: number, elapsedSeconds: number) => void
}

const CLOUD_SPRITE_SIZE = 128
const EDGE_PADDING = 30

const particleStyles: Record<Particle, ParticleStyle> = {
  embers: { shape: 'dot', count: 70, velocityX: 8, velocityY: -34, sizeRange: [0.8, 2.6], opacity: 0.75, isTwinkling: true },
  stars: { shape: 'dot', count: 150, velocityX: 0, velocityY: 0, sizeRange: [0.4, 1.4], opacity: 0.85, isTwinkling: true },
  acid: { shape: 'streak', count: 80, velocityX: -26, velocityY: 300, sizeRange: [0.5, 1.1], opacity: 0.3, streakDuration: 0.05 },
  dust: { shape: 'streak', count: 120, velocityX: 95, velocityY: 8, sizeRange: [0.6, 2], opacity: 0.4, streakDuration: 0.06 },
  storm: { shape: 'streak', count: 80, velocityX: 240, velocityY: 6, sizeRange: [0.5, 1.2], opacity: 0.28, streakDuration: 0.16 },
  haze: { shape: 'cloud', count: 11, velocityX: 14, velocityY: 0, sizeRange: [130, 280], opacity: 0.11 },
  diamonds: { shape: 'dot', count: 60, velocityX: 4, velocityY: 62, sizeRange: [0.8, 2.2], opacity: 0.7, isTwinkling: true },
  snow: { shape: 'dot', count: 90, velocityX: 7, velocityY: 16, sizeRange: [0.7, 2.1], opacity: 0.65, isTwinkling: true }
}

const createParticle = ([minSize, maxSize]: ParticleStyle['sizeRange']): ParticleState => {
  const depth = Math.random()
  return { x: Math.random(), y: Math.random(), size: lerp(minSize, maxSize, depth), depth, phase: Math.random() * Math.PI * 2 }
}

const createCloudSprite = (color: string): HTMLCanvasElement => {
  const sprite = document.createElement('canvas')
  sprite.width = CLOUD_SPRITE_SIZE
  sprite.height = CLOUD_SPRITE_SIZE
  const context = sprite.getContext('2d')
  if (!context) return sprite

  const center = CLOUD_SPRITE_SIZE / 2
  const gradient = context.createRadialGradient(center, center, 0, center, center, center)
  gradient.addColorStop(0, color)
  gradient.addColorStop(1, `${color}00`)
  context.fillStyle = gradient
  context.fillRect(0, 0, CLOUD_SPRITE_SIZE, CLOUD_SPRITE_SIZE)
  return sprite
}

const wrapPosition = (position: number): number => position - Math.floor(position)

export const createParticleSystem = (context: CanvasRenderingContext2D, particle: Particle, glowColor: string): ParticleSystem => {
  const style = particleStyles[particle]
  const { shape, velocityX, velocityY, streakDuration = 0 } = style
  const particles = Array.from({ length: style.count }, () => createParticle(style.sizeRange))
  const cloudSprite = createCloudSprite(glowColor)
  const color = particle === 'embers' ? '#ffe0a0' : '#ffffff'

  const drawDot = (x: number, y: number, size: number): void => {
    context.beginPath()
    context.arc(x, y, size, 0, Math.PI * 2)
    context.fill()
  }

  const drawStreak = (x: number, y: number, size: number, speed: number): void => {
    context.lineWidth = size
    context.beginPath()
    context.moveTo(x, y)
    context.lineTo(x - velocityX * speed * streakDuration, y - velocityY * speed * streakDuration)
    context.stroke()
  }

  const drawCloud = (x: number, y: number, size: number): void => {
    context.drawImage(cloudSprite, x - size * 2, y - size * 0.6, size * 4, size * 1.2)
  }

  const drawShape = { dot: drawDot, streak: drawStreak, cloud: drawCloud }[shape]

  const draw: ParticleSystem['draw'] = (width, height, time, elapsedSeconds) => {
    context.clearRect(0, 0, width, height)
    context.fillStyle = color
    context.strokeStyle = color

    for (const state of particles) {
      const speed = 0.35 + state.depth * 0.9
      const padding = shape === 'cloud' ? state.size * 2 : EDGE_PADDING
      const fieldWidth = width + padding * 2
      const fieldHeight = height + padding * 2
      const twinkle = style.isTwinkling ? 0.65 + 0.35 * Math.sin(time / 700 + state.phase) : 1

      state.x = wrapPosition(state.x + velocityX * speed * elapsedSeconds / fieldWidth)
      state.y = wrapPosition(state.y + velocityY * speed * elapsedSeconds / fieldHeight)
      context.globalAlpha = style.opacity * (0.35 + state.depth * 0.65) * twinkle
      drawShape(state.x * fieldWidth - padding, state.y * fieldHeight - padding, state.size, speed)
    }
  }

  return { draw }
}
