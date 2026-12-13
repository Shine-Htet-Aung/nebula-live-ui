<script setup lang="ts">
import { Play, CalendarDays, Trophy, Star } from 'lucide-vue-next'

defineProps<{
  liveCount: number
}>()

const stats = [
  { label: 'LIVE MATCHES', value: 'live', icon: Play, color: 'purple' },
  { label: 'TODAY', value: '—', icon: CalendarDays, color: 'blue' },
  { label: 'COMPETITIONS', value: '—', icon: Trophy, color: 'green' },
  { label: 'FAVORITES', value: '0', icon: Star, color: 'orange' },
]
</script>

<template>
  <section class="stats-grid">
    <article v-for="stat in stats" :key="stat.label" class="stat-card">
      <div class="stat-icon" :class="stat.color">
        <component :is="stat.icon" :size="24" />
      </div>
      <div>
        <small>{{ stat.label }}</small>
        <strong>{{ stat.value === 'live' ? liveCount : stat.value }}</strong>
      </div>
    </article>
  </section>
</template>
