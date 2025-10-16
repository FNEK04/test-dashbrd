import { ref, watch, isRef } from 'vue'
import type { Ref } from 'vue'
import { apiFetch } from '../api/mock'

export interface UseDataFetcherResult<T> {
  data: Ref<T | null>
  loading: Ref<boolean>
  error: Ref<Error | null>
  refresh: () => Promise<void>
}

export function useDataFetcher<T>(urlOrRef: string | Ref<string>): UseDataFetcherResult<T> {
  const data = ref<T | null>(null)
  const loading = ref<boolean>(false)
  const error = ref<Error | null>(null)

  const getUrl = (): string => (isRef(urlOrRef) ? urlOrRef.value : urlOrRef)

  const fetchData = async () => {
    const url = getUrl()
    if (!url) return
    loading.value = true
    error.value = null
    try {
      const response = await apiFetch(url)
      data.value = (await response.json()) as T
    } catch (e) {
      error.value = e as Error
      data.value = null
    } finally {
      loading.value = false
    }
  }

  if (isRef(urlOrRef)) {
    watch(urlOrRef, () => {
      fetchData()
    }, { immediate: true })
  } else {
    fetchData()
  }

  return { data, loading, error, refresh: fetchData } as UseDataFetcherResult<T>
}


