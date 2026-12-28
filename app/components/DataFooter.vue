<script setup lang="ts">
import type { DailySnapshot, DailyWeather } from '#shared/types/weather'

const authorUrl = 'https://github.com/KutsunaSubaRya'
const licenseUrl = `${authorUrl}/Not-Earth-Weather/blob/main/LICENSE`
const linkClass = 'underline underline-offset-2 hover:text-white'

const updateTimeFormatter = new Intl.DateTimeFormat('zh-TW', {
  timeZone: 'Asia/Taipei',
  month: 'numeric',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23'
})

const props = defineProps<{ weather: DailyWeather | null, isLoading: boolean }>()

const describeSource = (sourceName: string, snapshot?: DailySnapshot<unknown> | null): string => {
  if (snapshot) return `${sourceName}（${updateTimeFormatter.format(snapshot.updatedAt)} 更新）`
  return props.isLoading ? '讀取中' : '內建資料'
}

const solarSource = computed(() => describeSource('NASA DONKI', props.weather?.solar))
const exoplanetsSource = computed(() => describeSource('NASA Exoplanet Archive', props.weather?.exoplanets))
const bodiesSource = computed(() => describeSource('Solar System OpenData', props.weather?.bodies))
</script>

<template>
  <footer class="mt-6 space-y-1 text-center text-xs text-balance text-white/80">
    <p>每天早上 6:00（UTC+8）自動向各 API 抓取一次資料，所有訪客共用同一份資料</p>
    <p>太陽活動：{{ solarSource }}</p>
    <p>太陽系天體：{{ bodiesSource }}</p>
    <p>系外行星：{{ exoplanetsSource }}</p>
    <p>氣溫與 15 日預報由平均溫度推算，日期以地球日計，僅供趣味參考</p>
    <p class="pt-2">
      © 2026
      <a :href="authorUrl" target="_blank" rel="noopener" :class="linkClass" aria-label="作者 SubaRya 的 GitHub（另開分頁）">SubaRya</a>
      ·
      <a :href="licenseUrl" target="_blank" rel="noopener" :class="linkClass" aria-label="MIT License 授權條款（另開分頁）">MIT License</a>
    </p>
  </footer>
</template>
