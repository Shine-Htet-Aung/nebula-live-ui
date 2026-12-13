<script setup lang="ts">
import { provide, ref } from 'vue'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import AppHeader from '@/components/layout/AppHeader.vue'

const search = ref('')

provide('dashboard-search', search)

function setTheme(dark: boolean) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
}
</script>

<template>
  <div class="app-shell">
    <AppSidebar />

    <main class="main-area">
      <AppHeader
        @search="search = $event"
        @theme="setTheme"
      />

      <div class="dashboard-content">
        <RouterView />
      </div>
    </main>
  </div>
</template>
