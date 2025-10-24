import { defineStore } from 'pinia'

export type AuthUser = {
  id: string
  email: string
  role: string
}

export const useAuthStore = defineStore(
  'auth',
  () => {
    const token = ref<string | null>(null)
    const user = ref<AuthUser | null>(null)

    function setAuth(newToken: string, newUser: AuthUser) {
      token.value = newToken
      user.value = newUser
    }

    function clearAuth() {
      token.value = null
      user.value = null
    }

    const isAuthenticated = computed(() => Boolean(token.value))

    return { token, user, isAuthenticated, setAuth, clearAuth }
  },
  {
    persist: true,
  },
)
