import { mountSuspended } from '@nuxt/test-utils/runtime'
import type { VueWrapper } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { planets } from '~/data/planetsFallback'

let page: VueWrapper

const mountSeo = async (planetId: string, isHomePage = false): Promise<void> => {
  const planet = planets.find(({ id }) => id === planetId)!
  const report = ref({ planet, days: [], temperature: getAverageTemperature(planet), label: '', icon: '' })
  page = await mountSuspended(defineComponent({
    setup: () => {
      usePlanetSeo(report, () => isHomePage)
      return () => h('div')
    }
  }))
}

const getMeta = (selector: string): string | null | undefined => document.head.querySelector(selector)?.getAttribute('content')
const getCanonicalUrl = (): string | null | undefined => document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')
const getStructuredData = () => JSON.parse(document.head.querySelector('script[type="application/ld+json"]')!.innerHTML)

afterEach(() => {
  page.unmount()
})

describe('usePlanetSeo', () => {
  it('首頁使用網站標題與網址', async () => {
    await mountSeo('pluto', true)
    await vi.waitFor(() => expect(document.title).toBe(SITE_TITLE))
    expect(getCanonicalUrl()).toBe(`${SITE_URL}/`)
    expect(getStructuredData()).toMatchObject({ '@type': 'WebSite', 'name': SITE_NAME })
  })

  it('太陽系天體的標題包含中英文名稱與溫度', async () => {
    await mountSeo('saturn')
    await vi.waitFor(() => expect(document.title).toBe('土星 Saturn 天氣與溫度 −139°｜SolarWeather'))
    expect(getCanonicalUrl()).toBe(`${SITE_URL}/saturn`)
    expect(getMeta('meta[property="og:url"]')).toBe(`${SITE_URL}/saturn`)
    expect(getStructuredData()).toMatchObject({ '@type': 'BreadcrumbList' })
  })

  it('系外行星的描述包含距離，外文名稱不重複', async () => {
    await mountSeo('k2-18-b')
    await vi.waitFor(() => expect(document.title).toBe('K2-18 b 天氣與溫度 11°｜SolarWeather'))
    expect(getMeta('meta[name="description"]')).toContain('124 光年外')
  })

  it('中文名稱的系外行星補上英文名稱', async () => {
    await mountSeo('proxima-centauri-b')
    await vi.waitFor(() => expect(document.title).toContain('比鄰星 b Proxima Centauri b'))
    expect(getMeta('meta[name="description"]')).toContain('4.2 光年外')
  })
})
