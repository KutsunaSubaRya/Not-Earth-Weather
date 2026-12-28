<script setup lang="ts">
import type { PlanetConfig } from '~/types/planet'

interface Period {
  title: string
  icon: string
  value: string
  unit: string
  note: string
  description: string
}

const props = defineProps<{ planet: PlanetConfig }>()

const HOURS_PER_DAY = 24
const EARTH_GRAVITY = 9.80665
const REFERENCE_WEIGHT = 60
const GAS_COLORS = ['bg-white/90', 'bg-white/55', 'bg-white/30', 'bg-white/20']

const gravityRatio = computed(() => props.planet.physics.gravity / EARTH_GRAVITY)
const formatDecimal = (value: number): string => value.toFixed(value >= 10 ? 1 : 2)

const describePeriod = (hours: number): Pick<Period, 'value' | 'unit' | 'note'> => {
  const earthDays = hours / HOURS_PER_DAY
  if (hours < 72) return { value: hours.toFixed(1), unit: '小時', note: `約 ${earthDays.toFixed(2)} 個地球日` }
  return { value: earthDays.toFixed(1), unit: '地球日', note: `約 ${Math.round(hours).toLocaleString('en-US')} 小時` }
}

const period = computed<Period>(() => {
  const { orbitalPeriod, sideralRotation = 0 } = props.planet.physics
  if (orbitalPeriod) {
    return {
      ...describePeriod(orbitalPeriod * HOURS_PER_DAY),
      title: '公轉週期',
      icon: 'i-lucide-orbit',
      description: '繞行恆星一圈的時間，也就是這裡的一年。'
    }
  }
  return {
    ...describePeriod(Math.abs(sideralRotation)),
    title: '自轉週期',
    icon: 'i-lucide-rotate-3d',
    description: sideralRotation < 0 ? '逆行自轉，太陽從西邊升起。' : '與地球相同，由西向東自轉。'
  }
})
</script>

<template>
  <div class="grid grid-cols-2 gap-3">
    <GlassCard title="重力" icon="i-lucide-arrow-down-to-line">
      <p class="text-3xl font-light tabular-nums">{{ formatDecimal(planet.physics.gravity) }} <span class="text-base">m/s²</span></p>
      <p class="mt-1 text-sm font-medium">地球的 {{ formatDecimal(gravityRatio) }} 倍</p>
      <p class="mt-3 text-sm text-pretty text-white/75">{{ REFERENCE_WEIGHT }} 公斤的人，在這裡量起來像 {{ Math.round(REFERENCE_WEIGHT * gravityRatio).toLocaleString('en-US') }} 公斤。</p>
    </GlassCard>

    <GlassCard title="大氣成分" icon="i-lucide-layers">
      <template v-if="planet.atmosphere.length">
        <div class="mt-1 flex h-2 gap-px overflow-hidden rounded-full" aria-hidden="true">
          <div v-for="(gas, index) in planet.atmosphere" :key="gas.name" :class="GAS_COLORS[index]" :style="{ width: `${gas.percent}%` }" />
        </div>
        <ul class="mt-2.5 space-y-0.5 text-sm">
          <li v-for="(gas, index) in planet.atmosphere" :key="gas.name" class="flex items-center gap-1.5">
            <span class="size-2 shrink-0 rounded-full" :class="GAS_COLORS[index]" />
            <span class="min-w-0 grow">{{ gas.name }}</span>
            <span class="tabular-nums">{{ gas.percent }}%</span>
          </li>
        </ul>
        <p class="mt-2 text-xs text-white/75">{{ planet.atmosphereNote }}</p>
      </template>
      <p v-else class="text-xl font-medium text-pretty">{{ planet.atmosphereNote }}</p>
    </GlassCard>

    <GlassCard :title="period.title" :icon="period.icon">
      <p class="text-3xl font-light tabular-nums">{{ period.value }} <span class="text-base">{{ period.unit }}</span></p>
      <p class="mt-1 text-sm font-medium">{{ period.note }}</p>
      <p class="mt-3 text-sm text-pretty text-white/75">{{ period.description }}</p>
    </GlassCard>

    <GlassCard title="環境警告" icon="i-lucide-triangle-alert">
      <p class="text-xl font-medium">{{ planet.warning.title }}</p>
      <p class="mt-2 text-sm text-pretty text-white/75">{{ planet.warning.text }}</p>
    </GlassCard>
  </div>
</template>
