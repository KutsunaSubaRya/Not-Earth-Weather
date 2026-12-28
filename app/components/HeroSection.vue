<script setup lang="ts">
import type { PlanetReport } from '~/composables/useSolarWeather'

const props = defineProps<{ report: PlanetReport }>()
const today = computed(() => props.report.days[0])
const distance = computed(() => describeDistance(props.report.planet))
const badges = computed(() => [...props.report.planet.badges, '🧪 概念模擬'])
</script>

<template>
  <section class="flex flex-col items-center py-10 text-center text-shadow-black/25 text-shadow-md sm:pt-16 sm:pb-14">
    <h1 class="text-4xl font-normal">{{ report.planet.name }}</h1>
    <p class="mt-1 text-base font-medium text-white/90">{{ report.planet.landmark }}</p>
    <p v-if="distance" class="mt-1 flex items-center gap-1.5 text-base font-medium">
      <UIcon name="i-lucide-telescope" class="size-4" />{{ distance }}
    </p>
    <p class="mt-1 text-8xl leading-none font-extralight tracking-tight tabular-nums sm:text-9xl">
      {{ formatTemperature(report.temperature) }}
    </p>
    <p class="mt-3 text-xl font-medium">{{ report.label }}</p>
    <p class="mt-0.5 flex h-7 gap-4 text-lg font-medium tabular-nums">
      <template v-if="today">
        <span>最高 {{ formatTemperature(today.high) }}</span>
        <span>最低 {{ formatTemperature(today.low) }}</span>
      </template>
    </p>
    <div class="mt-4 flex flex-wrap justify-center gap-2">
      <UBadge
        v-for="badge in badges"
        :key="badge"
        :label="badge"
        variant="soft"
        color="neutral"
        class="rounded-full border border-white/20 bg-white/15 px-3 py-1 text-sm font-medium text-white backdrop-blur-md"
      />
    </div>
  </section>
</template>
