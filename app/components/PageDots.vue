<script setup lang="ts">
import type { PlanetReport } from '~/composables/useSolarWeather'

const props = defineProps<{ reports: PlanetReport[], selectedId: string }>()
const listElement = ref<HTMLElement>()

useScrollToSelected(listElement, () => props.selectedId)
</script>

<template>
  <nav
    aria-label="頁面指示"
    class="fixed inset-x-0 bottom-0 z-20 border-t border-white/10 bg-black/25 px-8 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
  >
    <div
      ref="listElement"
      class="relative overflow-x-auto overscroll-x-contain [scrollbar-width:none] mask-x-from-90% [&::-webkit-scrollbar]:hidden"
    >
      <div class="mx-auto flex w-max px-4">
        <NuxtLink
          v-for="{ planet } in reports"
          :key="planet.id"
          :to="`/${planet.id}`"
          :prefetch="false"
          replace
          class="grid h-11 w-6 place-items-center transition-opacity focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
          :class="planet.id === selectedId ? 'opacity-100' : 'opacity-40'"
          :aria-label="planet.name"
          :aria-current="planet.id === selectedId"
        >
          <UIcon v-if="planet.id === 'sun'" name="i-lucide-sun" class="size-3.5" />
          <span v-else class="size-2 rounded-full bg-white" />
        </NuxtLink>
      </div>
    </div>
  </nav>
</template>
