import type { PlanetReport } from './useSolarWeather'

const getSearchName = ({ id, name }: PlanetReport['planet']): string => {
  if (/^\w/.test(name)) return name
  const englishName = id.split('-').map(word => word.length > 1 ? word.charAt(0).toUpperCase() + word.slice(1) : word).join(' ')
  return `${name} ${englishName}`
}

export const usePlanetSeo = (report: Ref<PlanetReport>, isHomePage: () => boolean): void => {
  const pageUrl = computed(() => isHomePage() ? `${SITE_URL}/` : `${SITE_URL}/${report.value.planet.id}`)

  const title = computed(() => {
    if (isHomePage()) return SITE_TITLE
    const { planet, temperature } = report.value
    return `${getSearchName(planet)} 天氣與溫度 ${formatTemperature(temperature)}｜${SITE_NAME}`
  })

  const description = computed(() => {
    if (isHomePage()) return SITE_DESCRIPTION
    const { planet } = report.value
    const distance = describeDistance(planet)
    const location = distance ? `，位於 ${distance}` : ''
    return `${planet.name}：平均氣溫約 ${formatTemperature(getAverageTemperature(planet))}C${location}。${planet.summary}查看 15 日模擬預報、重力與大氣成分。`
  })

  const structuredData = computed(() => isHomePage()
    ? { '@context': 'https://schema.org', '@type': 'WebSite', 'name': SITE_NAME, 'alternateName': SITE_TITLE, 'url': pageUrl.value, 'inLanguage': 'zh-Hant' }
    : {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': SITE_NAME, 'item': `${SITE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': report.value.planet.name, 'item': pageUrl.value }
        ]
      })

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogUrl: pageUrl,
    ogType: 'website',
    ogSiteName: SITE_NAME,
    ogLocale: 'zh_TW',
    ogImage: `${SITE_URL}/og.jpg`,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: SITE_TITLE,
    twitterCard: 'summary_large_image'
  })

  useHead({
    link: [{ rel: 'canonical', href: pageUrl }],
    script: [{ type: 'application/ld+json', innerHTML: () => JSON.stringify(structuredData.value) }]
  })
}
