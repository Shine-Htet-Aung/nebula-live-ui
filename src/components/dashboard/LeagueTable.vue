<script setup lang="ts">
import { Trophy } from 'lucide-vue-next'
</script>

<template>
  <section class="panel side-panel">
    <div class="panel-heading">
      <h2><Trophy :size="18" class="gold-icon" /> League Table</h2>
      <span class="text-link">Coming soon</span>
    </div>
    <div class="placeholder-table">
      <div class="table-head"><span>#</span><span>Team</span><span>P</span><span>Pts</span></div>
      <div class="empty-state compact">Standings API is not implemented yet.</div>
    </div>
  </section>
</template>
