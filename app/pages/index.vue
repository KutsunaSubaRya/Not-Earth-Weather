<script setup lang="ts">
const DEFAULT_PLANET_ID = 'pluto'
const MIN_SWIPE_DISTANCE = 55
const SWIPE_DIRECTION_RATIO = 1.8

const route = useRoute()
const router = useRouter()
const { weather, reports, isLoading, loadWeather } = useSolarWeather()

const isMovingForward = ref(true)
let touchStart: { x: number, y: number } | null = null

const findReportIndex = (planetId: unknown): number => reports.value.findIndex(({ planet }) => planet.id === planetId)

const selectedIndex = computed(() => {
  const requestedIndex = findReportIndex(route.query.body)
  return requestedIndex === -1 ? findReportIndex(DEFAULT_PLANET_ID) : requestedIndex
})
const selectedReport = computed(() => reports.value[selectedIndex.value]!)
const selectedPlanet = computed(() => selectedReport.value.planet)
const solarDetail = computed(() => selectedPlanet.value.id === 'sun' ? weather.value?.solar?.data.detail : undefined)

const pageTransition = computed(() => ({
  enterActiveClass: 'transition-[opacity,translate] duration-350 ease-out',
  enterFromClass: `opacity-0 motion-reduce:translate-x-0 ${isMovingForward.value ? 'translate-x-9' : '-translate-x-9'}`,
  leaveActiveClass: 'transition-[opacity,translate] duration-150 ease-in',
  leaveToClass: `opacity-0 motion-reduce:translate-x-0 ${isMovingForward.value ? '-translate-x-6' : 'translate-x-6'}`
}))

useHead({
  title: () => `${selectedPlanet.value.name} ${formatTemperature(selectedReport.value.temperature)}｜SolarWeather 太陽系天氣預報`
})

const selectByIndex = async (index: number): Promise<void> => {
  const report = reports.value[index]
  if (!report || index === selectedIndex.value) return
  isMovingForward.value = index > selectedIndex.value
  await router.replace({ query: { body: report.planet.id } })
  window.scrollTo({ top: 0 })
}

const handlePlanetSelect = (planetId: string): Promise<void> => selectByIndex(findReportIndex(planetId))

const handleTouchStart = ({ touches }: TouchEvent): void => {
  const touch = touches[0]
  touchStart = touch && touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
}

const handleTouchEnd = ({ changedTouches }: TouchEvent): void => {
  const touch = changedTouches[0]
  if (!touchStart || !touch) return
  const deltaX = touch.clientX - touchStart.x
  const deltaY = touch.clientY - touchStart.y
  touchStart = null

  const isHorizontalSwipe = Math.abs(deltaX) > MIN_SWIPE_DISTANCE
    && Math.abs(deltaX) > Math.abs(deltaY) * SWIPE_DIRECTION_RATIO
  if (isHorizontalSwipe) selectByIndex(selectedIndex.value + (deltaX < 0 ? 1 : -1))
}

const handleTouchCancel = (): void => {
  touchStart = null
}

const handleKeyDown = ({ key, metaKey, ctrlKey, altKey }: KeyboardEvent): void => {
  if (metaKey || ctrlKey || altKey) return
  if (key === 'ArrowRight') selectByIndex(selectedIndex.value + 1)
  if (key === 'ArrowLeft') selectByIndex(selectedIndex.value - 1)
}

const handleVisibilityChange = (): void => {
  if (document.visibilityState === 'visible') loadWeather()
}

onMounted(() => {
  loadWeather()
  window.addEventListener('keydown', handleKeyDown)
  document.addEventListener('visibilitychange', handleVisibilityChange)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeyDown)
  document.removeEventListener('visibilitychange', handleVisibilityChange)
})
</script>

<template>
  <div class="min-h-dvh text-white lg:pl-80">
    <SkyBackground :planet="selectedPlanet" />

    <header class="sticky top-0 z-20 bg-black/15 pt-[env(safe-area-inset-top)] backdrop-blur-xl lg:fixed lg:inset-y-0 lg:left-0 lg:w-80 lg:border-r lg:border-white/10">
      <PlanetList :reports="reports" :selected-id="selectedPlanet.id" @select="handlePlanetSelect" />
    </header>

    <main
      class="touch-pan-y overflow-x-clip pb-[calc(5rem+env(safe-area-inset-bottom))]"
      @touchstart.passive="handleTouchStart"
      @touchend.passive="handleTouchEnd"
      @touchcancel.passive="handleTouchCancel"
    >
      <Transition mode="out-in" v-bind="pageTransition">
        <article :key="selectedPlanet.id" class="mx-auto max-w-3xl px-4">
          <HeroSection :report="selectedReport" />
          <div class="space-y-3">
            <GlassCard :title="solarDetail ? '太陽活動' : '今日概況'" :icon="selectedReport.icon">
              <p class="text-pretty">{{ solarDetail }}{{ selectedPlanet.summary }}</p>
              <p v-if="selectedPlanet.physics.distance" class="mt-2 text-sm text-pretty text-white/75">氣溫以「平衡溫度」推算，只計入恆星照射，不含大氣的保溫效果。</p>
            </GlassCard>
            <ForecastCard :report="selectedReport" />
            <DetailGrid :planet="selectedPlanet" />
          </div>
          <DataFooter :weather="weather" :is-loading="isLoading" />
        </article>
      </Transition>
    </main>

    <PageDots :reports="reports" :selected-id="selectedPlanet.id" @select="handlePlanetSelect" />
  </div>
</template>
