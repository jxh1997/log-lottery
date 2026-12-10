<script setup lang="ts">
import { provide } from 'vue'
import DemoWatermark from '@/components/DemoWatermark.vue'
import { loadingKey, loadingState } from '@/components/Loading'
// import PlayMusic from '@/components/PlayMusic/index.vue'

provide(loadingKey, loadingState)
const isDemo = import.meta.env.MODE === 'demo'
</script>

<template>
  <router-view />
  <DemoWatermark v-if="isDemo" />
</template>

<style scoped lang="scss"></style>
