<script setup lang="ts">
import { computed, inject, onMounted, ref } from 'vue'
import HeroBanner from '../components/dashboard/HeroBanner.vue'
import StatsCards from '../components/dashboard/StatsCards.vue'
import TodayMatches from '../components/dashboard/TodayMatches.vue'
import LeagueTable from '../components/dashboard/LeagueTable.vue'
import TopScorers from '../components/dashboard/TopScorers.vue'
import { getLiveMatches } from '../services/match.service'
import type { MatchView } from '../types/match'

const matches = ref<MatchView[]>([])
const loading = ref(false)
const error = ref('')
const search = inject('dashboard-search', ref(''))

const filteredMatches = computed(() => {
  const term = search.value.trim().toLowerCase()
  if (!term) return matches.value

  return matches.value.filter((match) =>
    [match.home, match.away, match.competition].some((value) =>
      value.toLowerCase().includes(term),
    ),
  )
})

async function loadMatches() {
  loading.value = true
  error.value = ''

  try {
    matches.value = await getLiveMatches()
  } catch (err) {
    console.error('Failed to load live matches:', err)
    error.value = 'Unable to connect to Nebula Live API. Check that Laravel is running.'
  } finally {
    loading.value = false
  }
}

onMounted(loadMatches)
</script>

<template>
  <div class="home-dashboard">
    <HeroBanner />

    <StatsCards :live-count="matches.length" />

    <div class="dashboard-grid">
      <TodayMatches
        :matches="filteredMatches"
        :loading="loading"
        :error="error"
        @refresh="loadMatches"
      />

      <aside class="right-column">
        <LeagueTable />
        <TopScorers />
      </aside>
    </div>

    <footer class="footer">
      <span>NEBULA LIVE</span>
      <span>Football. Live. Everywhere.</span>
    </footer>
  </div>
</template>
