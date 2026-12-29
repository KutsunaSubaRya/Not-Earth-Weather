import { mountSuspended, registerEndpoint } from '@nuxt/test-utils/runtime'
import { flushPromises, type VueWrapper } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import IndexPage from '~/pages/[[planet]].vue'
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
  page = await mountSuspended(IndexPage, { route: '/mars' })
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

  it('首頁預設顯示冥王星', async () => {
    await useRouter().replace('/')
    await expectSelected('冥王星')
  })

  it('舊版網址轉往新的星球網址', async () => {
    await useRouter().replace('/?body=sun')
    await expectSelected('太陽')
    expect(useRouter().currentRoute.value.fullPath).toBe('/sun')
  })

  it('星球列表連到各自的網址', async () => {
    const saturnLink = page.find('nav[aria-label="選擇星球"] a[aria-label^="土星"]')
    expect(saturnLink.attributes('href')).toBe('/saturn')
    await useRouter().replace('/saturn')
    await expectSelected('土星')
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
    expect(solarSystem!.findAll('a')).toHaveLength(16)
    expect(solarSystem!.text()).not.toContain('光年外')
    expect(exoplanets!.findAll('a').every(link => link.text().includes('光年外'))).toBe(true)

    expect(page.find('article').text()).not.toContain('光年外')
    await useRouter().replace('/wasp-76-b')
    await expectSelected('WASP-76 b')
    await vi.waitFor(() => expect(page.find('article').text()).toContain('634 光年外'))
    expect(page.find('article').text()).toContain('平衡溫度')
  })

  it('停在第一顆星球時不會再往前', async () => {
    await useRouter().replace('/sun')
    await expectSelected('太陽')
    const replaceRoute = vi.spyOn(useRouter(), 'replace')
    await swipe(120)
    expect(replaceRoute).not.toHaveBeenCalled()
  })
})
