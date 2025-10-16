<script setup lang="ts">
import { ref, defineAsyncComponent } from 'vue'
import { useDataFetcher } from '../composables/useDataFetcher'

type DashboardItem = {
  id: number
  component: 'UserProfile' | 'Weather' | 'StockTicker'
  settings: Record<string, unknown>
}

const { data: items, loading, error } = useDataFetcher<DashboardItem[]>('/api/dashboard')

const registry: Record<string, ReturnType<typeof defineAsyncComponent>> = {
  UserProfile: defineAsyncComponent(() => import('./widgets/UserProfile.vue')),
  Weather: defineAsyncComponent(() => import('./widgets/Weather.vue')),
  StockTicker: defineAsyncComponent(() => import('./widgets/StockTicker.vue')),
}

const trackById = (item: DashboardItem) => item.id
</script>

<template>
  <div class="dashboard">
    <div v-if="loading" class="state">Loading dashboard...</div>
    <div v-else-if="error" class="state error">{{ error.message }}</div>
    <div v-else class="grid">
      <component
        v-for="it in items"
        :is="registry[it.component]"
        :key="trackById(it)"
        v-bind="it.settings"
        class="cell"
      />
    </div>
  </div>
  
</template>

<style scoped>
.dashboard { width: 100%; }
.state { text-align: center; padding: 20px }
.error { color: #ff6b6b }
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px }
.cell { min-height: 120px }

@media (max-width: 900px) { .grid { grid-template-columns: repeat(2, 1fr); gap: 12px } }
@media (max-width: 600px) { .grid { grid-template-columns: 1fr; gap: 10px } }
</style>


