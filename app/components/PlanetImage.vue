<script setup lang="ts">
defineProps<{ planetId: string }>()
</script>

<template>
  <img :src="`/planets/${planetId}.svg`" alt="" draggable="false" class="aspect-square select-none">
</template>
