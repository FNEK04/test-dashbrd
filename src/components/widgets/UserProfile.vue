<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { useDataFetcher } from '../../composables/useDataFetcher'
import { useUserStore, type UserProfileData } from '../../stores/userStore'

interface Props { userId: number }
const props = defineProps<Props>()

const url = computed(() => `/api/users/${props.userId}`)
const { data, loading, error } = useDataFetcher<UserProfileData>(url)

const userStore = useUserStore()

watchEffect(() => {
  if (data.value) {
    userStore.setUser(data.value)
  }
})
</script>

<template>
  <div class="widget">
    <h3>User Profile</h3>
    <div v-if="loading" class="skeleton">Loading user...</div>
    <div v-else-if="error" class="error">{{ error.message }}</div>
    <div v-else-if="data" class="content">
      <div class="row"><strong>Name:</strong> {{ data.name }}</div>
      <div class="row"><strong>City:</strong> {{ data.city }}</div>
    </div>
  </div>
  
</template>

<style scoped>
.widget { background: var(--widget-bg, #2b2b2b); padding: 12px; border-radius: 8px; text-align: left; }
.row { margin: 6px 0 }

@media (max-width: 600px) {
  .widget { padding: 10px; }
  .row { margin: 4px 0 }
}
.skeleton { opacity: 0.8 }
.error { color: #ff6b6b }
</style>


