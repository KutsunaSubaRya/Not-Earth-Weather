<script setup lang="ts">
defineProps<{ title: string, icon: string }>()
</script>

<template>
  <UCard
    as="section"
    variant="soft"
    :ui="{
      root: 'bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl divide-y-0 ring-0 text-white',
      header: 'px-4 pt-3 pb-0 sm:px-4',
      body: 'px-4 pt-2 pb-4 sm:px-4 sm:pt-2 sm:pb-4'
    }"
  >
    <template #header>
      <h2 class="flex items-center gap-1.5 text-[13px] font-medium text-white/75">
        <UIcon :name="icon" class="size-4 shrink-0" />
        {{ title }}
      </h2>
    </template>
    <slot />
  </UCard>
</template>
