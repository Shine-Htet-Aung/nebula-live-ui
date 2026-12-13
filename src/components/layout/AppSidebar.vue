<script setup lang="ts">
import { useRoute } from "vue-router"
import {
  House, CalendarDays, Trophy, Shield, ChartNoAxesColumn,
  Star, Settings, Zap
} from 'lucide-vue-next'

const items = [
  { name: 'Home', path: '/', icon: House },
  { name: 'Matches', path: '/matches', icon: CalendarDays },
  { name: 'Competitions', path: '/competitions', icon: Trophy },
  { name: 'Clubs', path: '/clubs', icon: Shield },
  { name: 'Standings', path: '/standings', icon: ChartNoAxesColumn },
  { name: 'Favorites', path: '/favorites', icon: Star },
  { name: 'Settings', path: '/settings', icon: Settings },
]
const route = useRoute()
</script>

<template>
  <aside class="sidebar">
    <RouterLink to="/" class="brand">
      <div class="brand-logo"><Zap :size="32" /></div>
      <div class="brand-name">
        <strong>NEBULA <span>LIVE</span></strong>
        <small>Football Live & Scores</small>
      </div>
    </RouterLink>

    <nav class="side-nav">
      <RouterLink
        v-for="item in items"
        :key="item.name"
        :to="item.path"
        class="nav-item"
        :class="{ active: route.path === item.path }"
      >
        <component :is="item.icon" :size="19" />
        <span>{{ item.name }}</span>
      </RouterLink>
    </nav>

    <div class="follow-card">
      <div class="follow-icon">♛</div>
      <strong>Follow Your Team</strong>
      <p>Get real-time updates!</p>
      <RouterLink to="/favorites" class="follow-button">Join Now →</RouterLink>
    </div>

    <div class="sidebar-bottom">
      <div class="avatar">S</div>
      <div>
        <strong>Guest User</strong>
        <small><i></i> Online</small>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.brand { color: inherit; text-decoration: none; }
.nav-item { text-decoration: none; }
.follow-button {
  display: inline-block; background: linear-gradient(90deg,#812fff,#5220c5);
  color: white; border-radius: 30px; padding: 7px 13px;
  font-size: 9px; text-decoration: none;
}
</style>
