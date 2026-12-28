<script setup lang="ts">
import type { PlanetReport } from '~/composables/useSolarWeather'

defineProps<{ reports: PlanetReport[], selectedId: string }>()
const emit = defineEmits<{ select: [planetId: string] }>()

const handleSelect = (planetId: string): void => emit('select', planetId)
</script>

<template>
  <nav
    aria-label="頁面指示"
    class="fixed inset-x-0 bottom-0 z-20 flex justify-center border-t border-white/10 bg-black/25 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
  >
    <button
      v-for="{ planet } in reports"
      :key="planet.id"
      type="button"
      tabindex="0"
      class="grid h-11 max-w-6 min-w-0 flex-1 cursor-pointer place-items-center transition-opacity focus-visible:outline-2 focus-visible:outline-white"
      :class="planet.id === selectedId ? 'opacity-100' : 'opacity-40'"
      :aria-label="planet.name"
      :aria-current="planet.id === selectedId"
      @click="handleSelect(planet.id)"
    >
      <UIcon v-if="planet.id === 'sun'" name="i-lucide-sun" class="size-3.5" />
      <span v-else class="size-2 rounded-full bg-white" />
    </button>
  </nav>
</template>
