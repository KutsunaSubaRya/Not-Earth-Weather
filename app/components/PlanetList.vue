<script setup lang="ts">
import type { PlanetReport } from '~/composables/useSolarWeather'

const props = defineProps<{ reports: PlanetReport[], selectedId: string }>()
const listElement = ref<HTMLElement>()

useScrollToSelected(listElement, () => props.selectedId)

const groups = computed(() => [
  { title: '太陽系', reports: props.reports.filter(({ planet }) => !describeDistance(planet)) },
  { title: '系外行星', reports: props.reports.filter(({ planet }) => describeDistance(planet)) }
])

const describeReport = ({ planet, label }: PlanetReport): string =>
  [describeDistance(planet), label].filter(Boolean).join(' · ')
</script>

<template>
  <nav
    ref="listElement"
    aria-label="選擇星球"
    class="relative flex gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] lg:h-full lg:flex-col lg:overflow-x-hidden lg:overflow-y-auto lg:p-4 [&::-webkit-scrollbar]:hidden"
  >
    <div v-for="group in groups" :key="group.title" role="group" :aria-label="group.title" class="flex shrink-0 items-center gap-2 lg:flex-col lg:items-stretch">
      <p class="px-1 text-xs font-medium whitespace-nowrap text-white/75 lg:pt-1" aria-hidden="true">{{ group.title }}</p>
      <NuxtLink
        v-for="report in group.reports"
        :key="report.planet.id"
        :to="`/${report.planet.id}`"
        :prefetch="false"
        replace
        :aria-label="`${report.planet.name}，${describeReport(report)}，${formatTemperature(report.temperature)}`"
        :aria-current="report.planet.id === selectedId"
        class="flex shrink-0 items-center gap-2 rounded-full border py-1 pr-3.5 pl-1.5 text-left text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:gap-3 lg:rounded-2xl lg:px-3 lg:py-2.5"
        :class="report.planet.id === selectedId ? 'border-white/35 bg-white/22' : 'border-white/10 bg-white/6 hover:bg-white/12'"
      >
        <PlanetImage
          :planet-id="report.planet.id"
          class="size-9 shrink-0 lg:size-11"
          :class="{ 'scale-140': report.planet.theme.hasRing }"
        />
        <span class="min-w-0 grow">
          <span class="block text-sm font-medium whitespace-nowrap lg:text-base">{{ report.planet.name }}</span>
          <span class="hidden truncate text-xs text-white/75 lg:block">{{ describeReport(report) }}</span>
        </span>
        <span class="hidden text-2xl font-light tabular-nums lg:block">{{ formatTemperature(report.temperature) }}</span>
      </NuxtLink>
    </div>
  </nav>
</template>
