<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useDataFetcher } from '../../composables/useDataFetcher'
import { useUserStore } from '../../stores/userStore'

interface Props { defaultCity: string }
const props = defineProps<Props>()

const userStore = useUserStore()

const effectiveCity = ref<string>(props.defaultCity)

watch(() => userStore.city, (newCity) => {
  if (newCity) effectiveCity.value = newCity
}, { immediate: true })

const url = computed(() => `/api/weather?city=${encodeURIComponent(effectiveCity.value)}`)
const { data, loading, error } = useDataFetcher<{ city: string; temperature: number; description: string }>(url)
</script>

<template>
  <div class="widget">
    <h3>Weather</h3>
    <div class="sub">City: {{ effectiveCity }}</div>
    <div v-if="loading" class="skeleton">Loading weather...</div>
    <div v-else-if="error" class="error">{{ error.message }}</div>
    <div v-else-if="data" class="content">
      <div class="row"><strong>Temperature:</strong> {{ data.temperature }}°C</div>
      <div class="row"><strong>Description:</strong> {{ data.description }}</div>
    </div>
  </div>
</template>

<style scoped>
.widget { background: var(--widget-bg, #2b2b2b); padding: 12px; border-radius: 8px; text-align: left; }
.sub { color: #888; margin-top: -4px; margin-bottom: 8px }
.skeleton { opacity: 0.8 }
.error { color: #ff6b6b }
.row { margin: 6px 0 }

@media (max-width: 600px) {
  .widget { padding: 10px; }
  .sub { margin-bottom: 6px }
  .row { margin: 4px 0 }
}
</style>


