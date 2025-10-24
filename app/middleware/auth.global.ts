export default defineNuxtRouteMiddleware((to) => {
  if (import.meta.server) return

  try {
    const piniaToken = useAuthStore().token
    const lsToken = (() => {
      try {
        const raw = localStorage.getItem('auth')
        return raw ? (JSON.parse(raw)?.token as string | null) : null
      } catch {
        return null
      }
    })()
    const isAuth = Boolean(piniaToken || lsToken)

    // Redirect authenticated users away from login page
    if (to.path === '/cms' && isAuth) {
      return navigateTo('/cms/dashboard')
    }

    // Protect /cms/* routes (except the login page itself)
    if (to.path.startsWith('/cms') && to.path !== '/cms' && !isAuth) {
      return navigateTo('/cms')
    }
  } catch (e) {
    // If parsing persisted state fails, treat as unauthenticated
    if (to.path.startsWith('/cms') && to.path !== '/cms') {
      return navigateTo('/cms')
    }
  }
})
