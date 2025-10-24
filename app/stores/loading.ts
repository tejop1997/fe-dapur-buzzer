import { defineStore } from 'pinia'

export const useLoadingStore = defineStore('loading', () => {
  const count = ref(0)
  const message = ref<string | null>(null)

  function start(msg?: string) {
    count.value++
    if (msg) message.value = msg
  }
  function stop() {
    count.value = Math.max(0, count.value - 1)
    if (count.value === 0) message.value = null
  }

  const isLoading = computed(() => count.value > 0)
  return { isLoading, count, message, start, stop }
})
