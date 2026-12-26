import { describe, expect, it, vi } from 'vitest'
import type { Particle } from '~/types/planet'
import { createParticleSystem } from '~/utils/particles'

const WIDTH = 400
const HEIGHT = 800

const createContext = () => ({
  clearRect: vi.fn(),
  beginPath: vi.fn(),
  arc: vi.fn(),
  fill: vi.fn(),
  moveTo: vi.fn(),
  lineTo: vi.fn(),
  stroke: vi.fn(),
  drawImage: vi.fn()
})

const createSystem = (particle: Particle) => {
  const context = createContext()
  return { context, system: createParticleSystem(context as unknown as CanvasRenderingContext2D, particle, '#ffffff') }
}

describe('createParticleSystem', () => {
  it.each([
    ['snow', 'arc', 90],
    ['storm', 'stroke', 80],
    ['haze', 'drawImage', 11]
  ] as const)('%s 以 %s 繪製 %i 個粒子', (particle, drawMethod, count) => {
    const { context, system } = createSystem(particle)
    system.draw(WIDTH, HEIGHT, 0, 0)
    expect(context.clearRect).toHaveBeenCalledWith(0, 0, WIDTH, HEIGHT)
    expect(context[drawMethod]).toHaveBeenCalledTimes(count)
  })

  it('粒子依速度移動', () => {
    const { context, system } = createSystem('diamonds')
    system.draw(WIDTH, HEIGHT, 0, 0)
    const initialPositions = context.arc.mock.calls.map(([x]) => x)
    context.arc.mockClear()
    system.draw(WIDTH, HEIGHT, 0, 0.05)
    expect(context.arc.mock.calls.map(([x]) => x)).not.toEqual(initialPositions)
  })

  it('離開畫面的粒子會從另一側回來', () => {
    const { context, system } = createSystem('embers')
    system.draw(WIDTH, HEIGHT, 0, 1000)
    for (const [x, y] of context.arc.mock.calls) {
      expect(x).toBeGreaterThanOrEqual(-30)
      expect(x).toBeLessThanOrEqual(WIDTH + 30)
      expect(y).toBeGreaterThanOrEqual(-30)
      expect(y).toBeLessThanOrEqual(HEIGHT + 30)
    }
  })
})
