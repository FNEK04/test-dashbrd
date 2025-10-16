import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface UserProfileData {
  id: number
  name: string
  city: string
}

export const useUserStore = defineStore('user', () => {
  const user = ref<UserProfileData | null>(null)

  const city = computed(() => user.value?.city || null)

  function setUser(u: UserProfileData | null) {
    user.value = u
  }

  return { user, city, setUser }
})


