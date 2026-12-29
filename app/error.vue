<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const message = computed(() => props.error.statusCode === 404 ? '這顆星球還沒被發現' : '訊號中斷，請稍後再試')

useHead({ title: () => `${message.value}｜${SITE_NAME}` })

const handleReturn = (): Promise<void> => clearError({ redirect: '/' })
</script>

<template>
  <main class="grid min-h-dvh place-content-center gap-3 bg-[#0d0820] p-6 text-center text-white">
    <p class="text-8xl font-extralight tabular-nums">{{ error.statusCode }}</p>
    <h1 class="text-xl font-medium">{{ message }}</h1>
    <button
      type="button"
      class="mx-auto mt-3 cursor-pointer rounded-full border border-white/20 bg-white/15 px-5 py-2 font-medium hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-white"
      @click="handleReturn"
    >
      回到天氣預報
    </button>
  </main>
</template>
