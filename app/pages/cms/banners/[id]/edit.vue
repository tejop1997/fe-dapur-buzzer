<script lang="ts" setup>
  definePageMeta({ layout: 'cms', title: 'Edit Banner' })
  const route = useRoute()
  const router = useRouter()
  const id = computed(() => String(route.params.id || ''))

  type Slider = {
    id?: string
    _id?: string
    title?: string
    image?: string
    link?: string | null
    active?: boolean
  }
  type ApiFailure = { message?: string; statusMessage?: string }

  const loading = ref(true)
  const errorMsg = ref<string | null>(null)
  const initial = ref<{
    title?: string
    link?: string | null
    active?: boolean
    image?: string
  } | null>(null)

  async function fetchDetail() {
    loading.value = true
    errorMsg.value = null
    const res = await apiGet<Slider, ApiFailure>(`/api/sliders/${id.value}`)
    if (!res.ok) {
      errorMsg.value = res.error?.statusMessage || res.error?.message || 'Gagal memuat data'
      loading.value = false
      return
    }
    const d = res.data || {}
    initial.value = {
      title: d.title ?? '',
      link: d.link ?? '',
      active: d.active ?? true,
      image: d.image,
    }
    loading.value = false
  }

  onMounted(fetchDetail)

  async function remove() {
    if (!confirm('Hapus banner ini?')) return
    const res = await apiDel<{ success: true }, ApiFailure>(`/api/sliders/${id.value}`, {
      showLoading: true,
      loadingMessage: 'Menghapus...',
    })
    if (!res.ok) {
      return alert(res.error?.statusMessage || res.error?.message || 'Gagal menghapus')
    }
    await navigateTo('/cms/banners')
  }
</script>

<template>
  <section class="mx-auto max-w-4xl p-6">
    <header class="mb-6 flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold">Edit Banner</h1>
        <p class="text-sm text-gray-500">ID: {{ id }}</p>
      </div>
      <button
        type="button"
        class="rounded border border-red-200 bg-red-600 px-3 py-1.5 text-sm text-white hover:bg-red-700"
        @click="remove"
      >
        Hapus
      </button>
    </header>

    <div v-if="loading" class="rounded border bg-white p-4 text-sm">Memuat...</div>
    <div v-else-if="errorMsg" class="rounded border bg-red-50 p-4 text-sm text-red-700">
      {{ errorMsg }}
    </div>
    <cms-banner-form v-else :id="id" :initial="initial || undefined" />
  </section>
</template>
