<script setup lang="ts">
import { ref } from 'vue'
import { Search, Moon, Sun, Bell } from 'lucide-vue-next'

const emit = defineEmits<{
  search: [value: string]
  theme: [dark: boolean]
}>()

const query = ref('')
const dark = ref(true)

function toggleTheme() {
  dark.value = !dark.value
  emit('theme', dark.value)
}
</script>

<template>
  <header class="topbar">
    <div class="search-box">
      <Search :size="19" />
      <input
        v-model="query"
        placeholder="Search teams, leagues..."
        @input="emit('search', query)"
      />
    </div>

    <div class="topbar-right">
      <span class="live-indicator"><i></i> Live</span>
      <span class="current-date">{{ new Date().toLocaleDateString() }}</span>
      <button class="icon-button" aria-label="Notifications"><Bell :size="19" /></button>
      <button class="icon-button" aria-label="Toggle theme" @click="toggleTheme">
        <component :is="dark ? Moon : Sun" :size="20" />
      </button>
      <div class="avatar">S</div>
    </div>
  </header>
</template>
