<script setup lang="ts">
import { CircleDot, ChevronRight, RefreshCw } from 'lucide-vue-next'
import type { MatchView } from '../../types/match'

defineProps<{
  matches: MatchView[]
  loading: boolean
  error: string
}>()

const emit = defineEmits<{ refresh: [] }>()

function isLive(status: string) {
  return ['live', 'in_play', 'in-play', '1h', '2h', 'first_half', 'second_half'].includes(
    status.toLowerCase()
  )
}
</script>

<template>
  <section class="panel matches-panel">
    <div class="panel-heading">
      <h2><CircleDot :size="18" class="green-icon" /> Today's Matches</h2>
      <button class="text-link" @click="emit('refresh')">
        <RefreshCw :size="14" /> Refresh
      </button>
    </div>

    <div v-if="loading" class="empty-state">Loading matches...</div>
    <div v-else-if="error" class="empty-state error-state">
      {{ error }}
      <button class="retry-button" @click="emit('refresh')">Try again</button>
    </div>
    <div v-else-if="matches.length === 0" class="empty-state">
      <span class="empty-ball">⚽</span>
      <strong>No live matches found</strong>
      <p>There are currently no live matches in your database.</p>
    </div>

    <div v-else class="match-list">
      <article v-for="match in matches" :key="match.id" class="match-row">
        <div class="competition">
          <span class="league-symbol">⚽</span>
          <span>{{ match.competition }}</span>
        </div>
        <strong class="team home-team">{{ match.home }}</strong>
        <div class="score">
          {{ match.homeScore }} <span>:</span> {{ match.awayScore }}
        </div>
        <strong class="team away-team">{{ match.away }}</strong>
        <div class="match-status">
          <span v-if="isLive(match.status)" class="live-pill">
            {{ match.minute ? `${match.minute}'` : 'LIVE' }}
          </span>
          <span v-else class="status-pill">{{ match.status }}</span>
        </div>
        <ChevronRight :size="16" class="row-chevron" />
      </article>
    </div>
  </section>
</template>
