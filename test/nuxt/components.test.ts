import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it, vi } from 'vitest'
import { DataFooter, DetailGrid, ForecastCard, PageDots, TemperatureBar } from '#components'
import type { PlanetReport } from '~/composables/useSolarWeather'
import { planets } from '~/data/planetsFallback'
import { createWeather } from '../fixtures/weather'

const createReport = (planetId: string, hasForecast = true): PlanetReport => {
  const planet = planets.find(({ id }) => id === planetId)!
  const days = hasForecast ? buildForecast(planet, '2026-12-27') : []
  return { planet, days, temperature: getAverageTemperature(planet), label: '薄霧', icon: 'i-lucide-cloud-fog' }
}

describe('TemperatureBar', () => {
  it('依整段預報範圍定位區間與目前溫度', async () => {
    const bar = await mountSuspended(TemperatureBar, { props: { low: 25, high: 75, min: 0, max: 100, current: 50 } })
    const segmentStyle = bar.find('[style]').attributes('style')
    expect(segmentStyle).toContain('left: 25%')
    expect(segmentStyle).toContain('width: 50%')
    expect(bar.find('.bg-white').exists()).toBe(true)
  })

  it('沒有目前溫度時不顯示圓點', async () => {
    const bar = await mountSuspended(TemperatureBar, { props: { low: -238, high: -223, min: -240, max: -220 } })
    expect(bar.find('.bg-white').exists()).toBe(false)
  })
})

describe('ForecastCard', () => {
  it('列出 15 天預報', async () => {
    const card = await mountSuspended(ForecastCard, { props: { report: createReport('pluto') } })
    expect(card.findAll('li')).toHaveLength(15)
    expect(card.text()).toContain('今天')
  })

  it('尚無預報時顯示載入狀態', async () => {
    const card = await mountSuspended(ForecastCard, { props: { report: createReport('pluto', false) } })
    expect(card.find('[role="status"]').exists()).toBe(true)
  })
})

describe('DetailGrid', () => {
  it('以地球日顯示慢速逆行自轉', async () => {
    const grid = await mountSuspended(DetailGrid, { props: { planet: createReport('venus').planet } })
    expect(grid.text()).toContain('243.0 地球日')
    expect(grid.text()).toContain('逆行自轉')
  })

  it('以小時顯示快速自轉，並與地球重力比較', async () => {
    const grid = await mountSuspended(DetailGrid, { props: { planet: createReport('jupiter').planet } })
    expect(grid.text()).toContain('9.9 小時')
    expect(grid.text()).toContain('地球的 2.53 倍')
  })
})

describe('DetailGrid 系外行星與無大氣天體', () => {
  it('系外行星顯示公轉週期', async () => {
    const grid = await mountSuspended(DetailGrid, { props: { planet: createReport('55-cancri-e').planet } })
    expect(grid.text()).toContain('公轉週期')
    expect(grid.text()).toContain('17.7 小時')
    expect(grid.text()).not.toContain('自轉')
  })

  it('沒有大氣成分時只顯示說明', async () => {
    const grid = await mountSuspended(DetailGrid, { props: { planet: createReport('haumea').planet } })
    expect(grid.text()).toContain('未偵測到大氣')
    expect(grid.text()).not.toContain('%')
  })
})

describe('PageDots', () => {
  it('標示目前星球並連到各星球網址', async () => {
    const reports = [createReport('sun'), createReport('mars')]
    const dots = await mountSuspended(PageDots, { props: { reports, selectedId: 'mars' } })
    expect(dots.find('[aria-current="true"]').attributes('aria-label')).toBe('火星')
    expect(dots.find('[aria-label="太陽"]').attributes('href')).toBe('/sun')
  })

  it('選取的星球改變時捲動到該指示點', async () => {
    const scrollTo = vi.spyOn(HTMLElement.prototype, 'scrollTo').mockImplementation(() => {})
    const reports = [createReport('sun'), createReport('mars')]
    const dots = await mountSuspended(PageDots, { props: { reports, selectedId: 'mars' } })
    expect(scrollTo).toHaveBeenLastCalledWith(expect.objectContaining({ behavior: 'instant' }))
    await dots.setProps({ selectedId: 'sun' })
    expect(scrollTo).toHaveBeenLastCalledWith(expect.objectContaining({ behavior: 'smooth' }))
    scrollTo.mockRestore()
  })
})

describe('DataFooter', () => {
  it('以台灣時間顯示更新時間', async () => {
    const footer = await mountSuspended(DataFooter, { props: { weather: createWeather(), isLoading: false } })
    expect(footer.text()).toMatch(/Solar System OpenData（12\/27\s06:00 更新）/)
    expect(footer.text()).toMatch(/NASA Exoplanet Archive（12\/27\s06:00 更新）/)
  })

  it('區分讀取中與使用內建資料', async () => {
    const footer = await mountSuspended(DataFooter, { props: { weather: null, isLoading: true } })
    expect(footer.text()).toContain('讀取中')
    await footer.setProps({ isLoading: false })
    expect(footer.text()).toContain('內建資料')
  })

  it('顯示作者與授權連結', async () => {
    const footer = await mountSuspended(DataFooter, { props: { weather: null, isLoading: false } })
    expect(footer.text()).toMatch(/© 2026\s+SubaRya\s+·\s+MIT License/)
    expect(footer.findAll('a').map(link => link.attributes('href'))).toEqual([
      'https://github.com/KutsunaSubaRya',
      'https://github.com/KutsunaSubaRya/Not-Earth-Weather/blob/main/LICENSE'
    ])
  })
})
