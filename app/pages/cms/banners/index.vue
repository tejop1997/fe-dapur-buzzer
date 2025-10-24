<script lang="ts" setup>
  definePageMeta({ layout: 'cms', title: 'Banner Slider' })

  import type { Banner } from '../../../composables/useBanners'
  const { list, toggle, remove } = useBanners()
  const items = ref<Banner[]>([])
  const loading = ref(false)
  const errorMsg = ref<string | null>(null)

  async function fetchData() {
    loading.value = true
    errorMsg.value = null
    const res = await list()
    if (!res.ok) {
      errorMsg.value = res.error?.statusMessage || res.error?.message || 'Gagal memuat data'
      items.value = []
    } else {
      items.value = res.data || []
    }
    loading.value = false
  }

  onMounted(fetchData)

  async function toggleActive(row: any) {
    const next = !row.active
    const res = await toggle(row.id, next)
    if (!res.ok) return alert(res.error?.statusMessage || res.error?.message || 'Gagal mengubah status')
    row.active = next
  }

  async function removeRow(row: any) {
    if (!confirm('Hapus banner ini?')) return
    const res = await remove(row.id)
    if (!res.ok) return alert(res.error?.statusMessage || res.error?.message || 'Gagal menghapus')
    items.value = items.value.filter(i => i.id !== row.id)
  }
</script>

<template>
  <section class="mx-auto max-w-6xl p-6">
    <header class="mb-6 flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold">Banner Slider</h1>
        <p class="text-sm text-gray-500">Daftar banner</p>
      </div>
      <NuxtLink
        to="/cms/banners/new"
        class="rounded bg-[#7c4dff] px-4 py-2 text-white hover:opacity-95"
      >
        Tambah
      </NuxtLink>
    </header>

    <div v-show="loading" class="rounded border bg-white p-4 text-sm">Memuat...</div>
    <div v-show="!loading && errorMsg" class="rounded border bg-red-50 p-4 text-sm text-red-700">
      {{ errorMsg }}
    </div>

    <div
      v-show="!loading && !errorMsg && items.length === 0"
      class="rounded border bg-white p-8 text-center text-sm text-gray-500"
    >
      Belum ada banner.
    </div>

    <div
      v-show="!loading && !errorMsg && items.length"
      class="overflow-hidden rounded border bg-white"
    >
      <table class="min-w-full text-sm">
        <thead class="bg-gray-50 text-left">
          <tr>
            <th class="px-3 py-2">Gambar</th>
            <th class="px-3 py-2">Title</th>
            <th class="px-3 py-2">Link</th>
            <th class="px-3 py-2">Active</th>
            <th class="px-3 py-2 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in items" :key="row.id" class="border-t">
            <td class="px-3 py-2">
              <img :src="row.image" alt="thumb" class="h-12 w-20 rounded object-cover" />
            </td>
            <td class="px-3 py-2">{{ row.title }}</td>
            <td class="px-3 py-2">
              <a
                v-if="row.link"
                :href="row.link"
                target="_blank"
                class="text-[#7c4dff] hover:underline"
              >
                {{ row.link }}
              </a>
              <span v-else class="text-gray-400">-</span>
            </td>
            <td class="px-3 py-2">
              <label class="inline-flex cursor-pointer items-center gap-2">
                <input type="checkbox" :checked="row.active" @change="toggleActive(row)" />
                <span>{{ row.active ? 'Active' : 'Inactive' }}</span>
              </label>
            </td>
            <td class="px-3 py-2 text-right"> 
              <div class="inline-flex gap-2">
                <NuxtLink
                  v-if="row.id"
                  :to="`/cms/banners/${row.id}/edit`"
                  class="rounded border px-2 py-1 hover:bg-gray-50"
                >
                  Edit
                </NuxtLink>
                <span v-else class="cursor-not-allowed rounded border px-2 py-1 text-gray-400">
                  Edit
                </span>
                <button
                  class="rounded border px-2 py-1 text-red-600 hover:bg-red-50"
                  @click="removeRow(row)"
                >
                  Hapus
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
