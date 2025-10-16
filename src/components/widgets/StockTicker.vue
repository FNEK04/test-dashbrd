<script setup lang="ts">
import { computed } from 'vue'
import { useDataFetcher } from '../../composables/useDataFetcher'

interface Props { symbols: string[] }
const props = defineProps<Props>()

type Stock = { symbol: string; price: number; change: number }

const url = computed(() => `/api/stocks?symbols=${encodeURIComponent(props.symbols.join(','))}`)
const { data, loading, error } = useDataFetcher<Stock[]>(url)
</script>

<template>
  <div class="widget">
    <h3>Stocks</h3>
    <div v-if="loading" class="skeleton">Loading stocks...</div>
    <div v-else-if="error" class="error">{{ error.message }}</div>
    <ul v-else-if="data" class="list">
      <li v-for="s in data" :key="s.symbol" class="item">
        <span class="sym">{{ s.symbol }}</span>
        <span class="price">{{ s.price.toFixed(2) }}</span>
        <span :class="['chg', s.change >= 0 ? 'up' : 'down']">{{ s.change.toFixed(2) }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.widget { background: var(--widget-bg, #2b2b2b); padding: 12px; border-radius: 8px; text-align: left; }
.skeleton { opacity: 0.8 }
.error { color: #ff6b6b }
.list { list-style: none; padding: 0; margin: 0 }
.item { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; padding: 6px 0; border-bottom: 1px solid #3a3a3a }
.sym { font-weight: 600 }
.price { text-align: right }
.chg { text-align: right }
.up { color: #4caf50 }
.down { color: #e53935 }

@media (max-width: 600px) {
  .widget { padding: 10px; }
  .item { gap: 6px; padding: 5px 0 }
}
</style>


