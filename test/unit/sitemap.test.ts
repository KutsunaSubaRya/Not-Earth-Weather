import { readFileSync } from 'node:fs'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { planets } from '../../app/data/planetsFallback'
import handleSitemapRequest from '../../server/routes/sitemap.xml.get'
import { SITE_URL } from '../../shared/utils/site'

vi.hoisted(() => {
  Object.assign(globalThis, { defineEventHandler: (handler: unknown) => handler })
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('搜尋引擎檔案', () => {
  it('sitemap 收錄首頁與所有星球', () => {
    vi.stubGlobal('setResponseHeader', vi.fn())
    const sitemap = handleSitemapRequest({} as Parameters<typeof handleSitemapRequest>[0]) as string
    const urls = [...sitemap.matchAll(/<loc>(.+?)<\/loc>/g)].map(([, url]) => url)
    expect(urls).toEqual([`${SITE_URL}/`, ...planets.map(({ id }) => `${SITE_URL}/${id}`)])
  })

  it('robots.txt 指向 sitemap', () => {
    expect(readFileSync('public/robots.txt', 'utf8')).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`)
  })
})
