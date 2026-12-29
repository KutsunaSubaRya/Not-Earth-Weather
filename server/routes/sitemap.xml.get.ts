import { planets } from '../../app/data/planetsFallback'
import { SITE_URL } from '../../shared/utils/site'

export default defineEventHandler((event): string => {
  const urls = ['', ...planets.map(({ id }) => id)].map(path => `  <url><loc>${SITE_URL}/${path}</loc></url>`)
  setResponseHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>'
  ].join('\n')
})
