<script setup lang="ts">
import type { PlanetReport } from '~/composables/useSolarWeather'

const props = defineProps<{ report: PlanetReport }>()
const lowestTemperature = computed(() => Math.min(...props.report.days.map(({ low }) => low)))
const highestTemperature = computed(() => Math.max(...props.report.days.map(({ high }) => high)))
</script>

<template>
  <GlassCard title="15 日天氣預報（模擬）" icon="i-lucide-calendar-days">
    <ul v-if="report.days.length" class="divide-y divide-white/12">
      <li
        v-for="(day, index) in report.days"
        :key="day.key"
        class="grid h-13 grid-cols-[2.9rem_2.6rem_3.1rem_1fr_3.1rem] items-center gap-x-2 tabular-nums sm:grid-cols-[4.5rem_9.5rem_4rem_1fr_4rem] sm:gap-x-3"
      >
        <div class="leading-tight">
          <div class="font-medium">{{ day.weekday }}</div>
          <div class="text-xs text-white/70">{{ day.date }}</div>
        </div>
        <div class="flex flex-col items-center sm:flex-row sm:gap-2.5" :title="day.label">
          <UIcon :name="day.icon" class="size-5 shrink-0 sm:size-6" />
          <div class="leading-tight">
            <div class="sr-only text-sm sm:not-sr-only">{{ day.label }}</div>
            <div v-if="day.chance !== null" class="text-xs font-medium text-sky-200">
              <span class="sr-only sm:not-sr-only">{{ report.planet.chanceLabel }}&nbsp;</span>{{ day.chance }}%
            </div>
          </div>
        </div>
        <div class="text-right text-white/75"><span class="sr-only">最低 </span>{{ formatTemperature(day.low) }}</div>
        <TemperatureBar :low="day.low" :high="day.high" :min="lowestTemperature" :max="highestTemperature" :current="index === 0 ? report.temperature : undefined" />
        <div class="text-right font-medium"><span class="sr-only">最高 </span>{{ formatTemperature(day.high) }}</div>
      </li>
    </ul>
    <div v-else class="space-y-3 py-2" role="status" aria-label="預報載入中">
      <USkeleton v-for="row in 15" :key="row" class="h-10 bg-white/10" />
    </div>
  </GlassCard>
</template>
