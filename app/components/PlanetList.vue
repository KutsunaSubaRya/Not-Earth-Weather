<script setup lang="ts">
import type { PlanetReport } from '~/composables/useSolarWeather'

const props = defineProps<{ reports: PlanetReport[], selectedId: string }>()
const emit = defineEmits<{ select: [planetId: string] }>()
const listElement = ref<HTMLElement>()

const scrollToSelected = (behavior: ScrollBehavior): void => {
  const list = listElement.value
  const item = list?.querySelector<HTMLElement>('[aria-current="true"]')
  if (!list || !item) return
  list.scrollTo({
    left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2,
    top: item.offsetTop - (list.clientHeight - item.offsetHeight) / 2,
    behavior
  })
}

const handleSelect = (planetId: string): void => emit('select', planetId)

watch(() => props.selectedId, () => scrollToSelected('smooth'), { flush: 'post' })
onMounted(() => scrollToSelected('instant'))
</script>

<template>
  <nav
    ref="listElement"
    aria-label="選擇星球"
    class="relative flex gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] lg:h-full lg:flex-col lg:overflow-x-hidden lg:overflow-y-auto lg:p-4 [&::-webkit-scrollbar]:hidden"
  >
    <button
      v-for="{ planet, label, temperature } in reports"
      :key="planet.id"
      type="button"
      tabindex="0"
      :aria-label="`${planet.name}，${label}，${formatTemperature(temperature)}`"
      :aria-current="planet.id === selectedId"
      class="flex shrink-0 cursor-pointer items-center gap-2 rounded-full border py-1 pr-3.5 pl-1.5 text-left text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:gap-3 lg:rounded-2xl lg:px-3 lg:py-2.5"
      :class="planet.id === selectedId ? 'border-white/35 bg-white/22' : 'border-white/10 bg-white/6 hover:bg-white/12'"
      @click="handleSelect(planet.id)"
    >
      <PlanetImage
        :planet-id="planet.id"
        class="size-9 shrink-0 lg:size-11"
        :class="{ 'scale-140': planet.theme.hasRing }"
      />
      <span class="min-w-0 grow">
        <span class="block text-sm font-medium whitespace-nowrap lg:text-base">{{ planet.name }}</span>
        <span class="hidden truncate text-xs text-white/75 lg:block">{{ label }}</span>
      </span>
      <span class="hidden text-2xl font-light tabular-nums lg:block">{{ formatTemperature(temperature) }}</span>
    </button>
  </nav>
</template>
