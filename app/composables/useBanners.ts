export type Banner = {
  id: string
  title: string
  image: string
  link?: string | null
  active: boolean
}

export type BannerPayload = {
  title: string
  image?: string
  link?: string | null
  active: boolean
}

export type ApiFailure = { message?: string; statusMessage?: string }

export function useBanners() {
  const normalize = (raw: any): Banner => ({
    id: (typeof raw?.id === 'string' && raw.id) || (typeof raw?._id === 'string' ? raw._id : ''),
    title: raw?.title ?? '',
    image: raw?.image ?? '',
    link: raw?.link ?? null,
    active: !!raw?.active,
  })

  const list = async () => {
    const res = await apiGet<{ items: any[] } | any[], ApiFailure>('/api/sliders', { showLoading: false })
    if (!res.ok) return res
    const data = Array.isArray(res.data) ? res.data : res.data.items
    const items = (data || []).map(normalize)
    return { ok: true as const, data: items, error: null }
  }

  const get = async (id: string) => {
    const res = await apiGet<any, ApiFailure>(`/api/sliders/${id}`, { showLoading: false })
    if (!res.ok) return res
    return { ok: true as const, data: normalize(res.data), error: null }
  }

  const create = async (payload: BannerPayload) =>
    apiPost<{ id: string }, ApiFailure>('/api/sliders', payload, {
      showLoading: true,
      loadingMessage: 'Menyimpan banner...',
    })

  const update = async (id: string, payload: BannerPayload) =>
    apiPut<{ id: string }, ApiFailure>(`/api/sliders/${id}`, payload, {
      showLoading: true,
      loadingMessage: 'Menyimpan banner...',
    })

  const toggle = async (id: string, active: boolean) =>
    apiPatch<{ success: true }, ApiFailure>(`/api/sliders/${id}`, { active }, {
      showLoading: true,
      loadingMessage: 'Menyimpan...',
    })

  const remove = async (id: string) =>
    apiDel<{ success: true }, ApiFailure>(`/api/sliders/${id}`, {
      showLoading: true,
      loadingMessage: 'Menghapus...',
    })

  return { list, get, create, update, toggle, remove }
}
