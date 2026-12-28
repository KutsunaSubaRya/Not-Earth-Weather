import { mountSuspended, registerEndpoint } from '@nuxt/test-utils/runtime'
import { flushPromises, type VueWrapper } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import IndexPage from '~/pages/index.vue'
import { createWeather } from '../fixtures/weather'

let page: VueWrapper

registerEndpoint('/api/weather', () => createWeather(Date.now()))

const getSelectedName = (): string => page.find('nav[aria-label="頁面指示"] [aria-current="true"]').attributes('aria-label')!

const expectSelected = (name: string): Promise<void> => vi.waitFor(() => expect(getSelectedName()).toBe(name))

const pressKey = async (key: string, options: KeyboardEventInit = {}): Promise<void> => {
  window.dispatchEvent(new KeyboardEvent('keydown', { key, ...options }))
  await flushPromises()
}

const swipe = async (deltaX: number, deltaY = 0): Promise<void> => {
  await page.find('main').trigger('touchstart', { touches: [{ clientX: 200, clientY: 200 }] })
  await page.find('main').trigger('touchend', { changedTouches: [{ clientX: 200 + deltaX, clientY: 200 + deltaY }] })
  await flushPromises()
}

beforeEach(async () => {
  localStorage.clear()
  clearNuxtState()
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  page = await mountSuspended(IndexPage, { route: '/?body=mars' })
  await flushPromises()
})
afterEach(() => {
  page.unmount()
  vi.restoreAllMocks()
})

describe('首頁', () => {
  it('依網址顯示星球', () => {
    expect(getSelectedName()).toBe('火星')
    expect(page.find('h1').text()).toBe('火星')
  })

  it('網址中的星球不存在時顯示冥王星', async () => {
    await useRouter().replace('/?body=earth')
    await flushPromises()
    await expectSelected('冥王星')
  })

  it('點選星球後更新網址', async () => {
    await page.find('nav[aria-label="選擇星球"] button[aria-label^="土星"]').trigger('click')
    await flushPromises()
    await expectSelected('土星')
    expect(useRouter().currentRoute.value.query.body).toBe('saturn')
  })

  it('左右方向鍵切換星球，忽略組合鍵', async () => {
    await pressKey('ArrowRight')
    await expectSelected('穀神星')
    await pressKey('ArrowLeft')
    await expectSelected('火星')
    const replaceRoute = vi.spyOn(useRouter(), 'replace')
    await pressKey('ArrowRight', { metaKey: true })
    expect(replaceRoute).not.toHaveBeenCalled()
  })

  it('水平滑動切換星球，忽略短距離與垂直滑動', async () => {
    await swipe(-120)
    await expectSelected('穀神星')
    await swipe(120)
    await expectSelected('火星')
    const replaceRoute = vi.spyOn(useRouter(), 'replace')
    await swipe(-30)
    await swipe(-80, 200)
    expect(replaceRoute).not.toHaveBeenCalled()
  })

  it('系外行星標示距離，太陽系天體則否', async () => {
    const [solarSystem, exoplanets] = page.findAll('nav[aria-label="選擇星球"] [role="group"]')
    expect(solarSystem!.findAll('button')).toHaveLength(16)
    expect(solarSystem!.text()).not.toContain('光年外')
    expect(exoplanets!.findAll('button').every(button => button.text().includes('光年外'))).toBe(true)

    expect(page.find('article').text()).not.toContain('光年外')
    await exoplanets!.find('button[aria-label^="WASP-76 b"]').trigger('click')
    await expectSelected('WASP-76 b')
    await vi.waitFor(() => expect(page.find('article').text()).toContain('634 光年外'))
    expect(page.find('article').text()).toContain('平衡溫度')
  })

  it('停在第一顆星球時不會再往前', async () => {
    await useRouter().replace('/?body=sun')
    await expectSelected('太陽')
    const replaceRoute = vi.spyOn(useRouter(), 'replace')
    await swipe(120)
    expect(replaceRoute).not.toHaveBeenCalled()
  })
})
