<script setup lang="ts">
import type { PlanetConfig } from '~/types/planet'

const props = defineProps<{ planet: PlanetConfig }>()

const skyStyle = computed(() => {
  const { glow, sky } = props.planet.theme
  return {
    backgroundImage: [
      `radial-gradient(90% 60% at 78% 4%, ${glow}40, transparent 70%)`,
      `linear-gradient(to bottom, ${sky[0]}, ${sky[1]} 58%, ${sky[2]} 125%)`
    ].join(', ')
  }
})
</script>

<template>
  <div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
    <Transition
      enter-active-class="transition-opacity duration-900"
      enter-from-class="opacity-0"
      leave-active-class="transition-opacity duration-900"
      leave-to-class="opacity-0"
    >
      <div :key="planet.id" class="absolute inset-0" :style="skyStyle">
        <PlanetImage
          :planet-id="planet.id"
          class="absolute brightness-75"
          :class="planet.theme.hasRing
            ? '-top-[62vmin] -right-[92vmin] w-[190vmin] max-w-[1250px] lg:-top-[370px] lg:-right-[420px]'
            : '-top-[18vmin] -right-[48vmin] w-[100vmin] max-w-[720px] lg:-top-[170px] lg:-right-[260px]'"
        />
      </div>
    </Transition>
    <ParticleCanvas :theme="planet.theme" />
    <div class="absolute inset-0 bg-linear-to-b from-black/10 via-black/15 to-black/35" />
  </div>
</template>
