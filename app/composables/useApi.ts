export type ApiMethod = 'get' | 'post' | 'put' | 'patch' | 'delete'

export interface ApiOptions {
  method?: ApiMethod
  body?: any
  params?: Record<string, any>
  headers?: Record<string, string>
  baseURL?: string
  timeout?: number
  token?: string
  showLoading?: boolean
  loadingMessage?: string
}

export type ApiOk<T> = { ok: true; data: T; error: null }
export type ApiErr<E> = { ok: false; data: null; error: E }
export type ApiResult<T, E> = ApiOk<T> | ApiErr<E>

export async function useApi<Success, Failure = any>(
  url: string,
  opts: ApiOptions = {},
): Promise<ApiResult<Success, Failure>> {
  const cfg = useRuntimeConfig()
  const loading = import.meta.client ? useLoadingStore() : null

  try {
    if (import.meta.client && opts.showLoading) {
      loading!.start(opts.loadingMessage)
    }

    const token =
      opts.token ??
      (import.meta.client
        ? (() => {
            try {
              // 0) Prefer live Pinia store when available
              const authStore = (globalThis as any).useAuthStore ? (globalThis as any).useAuthStore() : undefined
              // If not globally exposed, try direct import (Nuxt auto-import supports composables/stores)
              const store = authStore ?? (typeof useAuthStore === 'function' ? useAuthStore() : undefined)
              const storeToken = store
                ? (typeof (store as any).token === 'string'
                    ? (store as any).token
                    : (store as any).token?.value)
                : undefined
              if (typeof storeToken === 'string') return storeToken

              // 1) direct 'auth' key
              const rawAuth = localStorage.getItem('auth')
              if (rawAuth) {
                const parsed: any = JSON.parse(rawAuth)
                const t =
                  (typeof parsed?.token === 'string' && parsed.token) ||
                  (typeof parsed?.state?.token === 'string' && parsed.state.token) ||
                  (typeof parsed?.value?.token === 'string' && parsed.value.token) ||
                  undefined
                if (t) return t
              }

              // 2) pinia persisted root state: { auth: { token } }
              const rawPinia = localStorage.getItem('pinia')
              if (rawPinia) {
                const parsedPinia: any = JSON.parse(rawPinia)
                const auth = parsedPinia?.auth
                const t =
                  (typeof auth?.token === 'string' && auth.token) ||
                  (typeof auth?.state?.token === 'string' && auth.state.token) ||
                  (typeof auth?.value?.token === 'string' && auth.value.token) ||
                  undefined
                if (t) return t
              }

              return undefined
            } catch {
              return undefined
            }
          })()
        : undefined)
    const resolvedHeaders: Record<string, string> = {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...opts.headers,
    }

    const data = await $fetch<Success>(url, {
      method: opts.method ?? 'get',
      body: opts.body,
      params: opts.params,
      headers: resolvedHeaders,
      timeout: opts.timeout,
      baseURL: opts.baseURL ?? cfg.public?.BASE_API_URL,
    })

    return { ok: true, data, error: null }
  } catch (err: any) {
    const failure = (err?.data ?? { message: err?.statusMessage || err?.message }) as Failure
    return { ok: false, data: null, error: failure }
  } finally {
    if (import.meta.client && opts.showLoading) {
      loading!.stop()
    }
  }
}

// helpers
export const apiGet = <T, E = any>(u: string, o: Omit<ApiOptions, 'method' | 'body'> = {}) =>
  useApi<T, E>(u, { ...o, method: 'get' })
export const apiPost = <T, E = any>(
  u: string,
  b?: any,
  o: Omit<ApiOptions, 'method' | 'body'> = {},
) => useApi<T, E>(u, { ...o, method: 'post', body: b })

export const apiPut = <T, E = any>(
  url: string,
  body?: any,
  o: Omit<ApiOptions, 'method' | 'body'> = {},
) => useApi<T, E>(url, { ...o, method: 'put', body })

export const apiPatch = <T, E = any>(
  url: string,
  body?: any,
  o: Omit<ApiOptions, 'method' | 'body'> = {},
) => useApi<T, E>(url, { ...o, method: 'patch', body })

export const apiDel = <T, E = any>(url: string, o: Omit<ApiOptions, 'method' | 'body'> = {}) =>
  useApi<T, E>(url, { ...o, method: 'delete' })
