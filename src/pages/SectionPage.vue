<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Construction } from 'lucide-vue-next'

const route = useRoute()

const title = computed(() => String(route.meta.title ?? 'Nebula Live'))
const description = computed(() =>
  String(route.meta.description ?? 'Explore football with Nebula Live.'),
)
</script>

<template>
  <section class="section-page">
    <div class="section-heading">
      <div>
        <span class="section-eyebrow">NEBULA LIVE / {{ title.toUpperCase() }}</span>
        <h1>{{ title }}</h1>
        <p>{{ description }}</p>
      </div>
      <div class="section-icon"><Construction :size="28" /></div>
    </div>

    <div class="panel section-placeholder">
      <div class="placeholder-symbol">⚽</div>
      <h2>{{ title }} is coming soon</h2>
      <p>
        We're preparing this section. Its data and functionality will be
        connected to the Laravel API as the backend features become available.
      </p>
    </div>
  </section>
</template>

<style scoped>
.section-page { padding: 26px 2px; }
.section-heading {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 22px;
}
.section-eyebrow { color: #a36aff; font-size: 9px; letter-spacing: 1.2px; }
.section-heading h1 { font-size: 27px; margin: 8px 0; }
.section-heading p { color: var(--muted); font-size: 12px; }
.section-icon {
  width: 55px; height: 55px; border-radius: 15px;
  display: grid; place-items: center; color: #b18aff;
  background: #281750;
}
.section-placeholder { min-height: 300px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 25px; }
.placeholder-symbol { font-size: 40px; }
.section-placeholder h2 { font-size: 18px; margin: 12px 0 5px; }
.section-placeholder p { max-width: 390px; color: var(--muted); font-size: 11px; line-height: 1.8; }
.back-home { margin-top: 15px; color: #b18aff; text-decoration: none; font-size: 11px; }
</style>
