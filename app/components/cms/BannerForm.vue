<script lang="ts" setup>
  const props = defineProps<{
    id?: string
    initial?: { title?: string; link?: string | null; active?: boolean; image?: string }
  }>()

  const title = ref(props.initial?.title ?? '')
  const link = ref(props.initial?.link ?? '')
  const active = ref(props.initial?.active ?? true)
  const items = ref<
    {
      file?: File
      name: string
      url: string
      width?: number
      height?: number
      valid: boolean
      existing?: boolean
    }[]
  >([])

  const REQUIRED_W = 2274
  const REQUIRED_H = 1488

  const previews = computed(() => items.value)

  const dropActive = ref(false)
  const fileEl = ref<HTMLInputElement | null>(null)

  const browse = () => fileEl.value?.click()

  function revokeAllURLs() {
    for (const i of items.value) {
      try {
        URL.revokeObjectURL(i.url)
      } catch {}
    }
  }

  async function readImageMeta(
    file: File,
  ): Promise<{ width: number; height: number; url: string }> {
    const url = URL.createObjectURL(file)
    const img = new Image()
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve()
      img.onerror = () => reject(new Error('Failed to load image'))
      img.src = url
    })
    const meta = { width: img.width, height: img.height, url }
    return meta
  }

  const onFilesChange = async (e: Event) => {
    const input = e.target as HTMLInputElement
    const f = input.files && input.files[0] ? input.files[0] : null
    // revoke previous URLs (we only keep one image)
    revokeAllURLs()
    const results: typeof items.value = []
    if (f) {
      try {
        const meta = await readImageMeta(f)
        const valid = meta.width === REQUIRED_W && meta.height === REQUIRED_H
        results.push({
          file: f,
          name: f.name,
          url: meta.url,
          width: meta.width,
          height: meta.height,
          valid,
        })
      } catch {
        // skip unreadable image
      }
    }
    const invalidCount = results.filter(r => !r.valid).length
    if (invalidCount) {
      alert(`Gambar tidak sesuai dimensi. Wajib ${REQUIRED_W}x${REQUIRED_H}.`)
    }
    items.value = results
  }

  const onDrop = async (e: DragEvent) => {
    e.preventDefault()
    dropActive.value = false
    const dt = e.dataTransfer
    if (!dt) return
    const f = Array.from(dt.files).find(f => f.type.startsWith('image/')) || null
    if (!f) return
    // replace current selection with single image
    revokeAllURLs()
    const results: typeof items.value = []
    try {
      const meta = await readImageMeta(f)
      const valid = meta.width === REQUIRED_W && meta.height === REQUIRED_H
      results.push({
        file: f,
        name: f.name,
        url: meta.url,
        width: meta.width,
        height: meta.height,
        valid,
      })
    } catch {}
    const invalidCount = results.filter(r => !r.valid).length
    if (invalidCount) alert(`Gambar tidak sesuai dimensi. Wajib ${REQUIRED_W}x${REQUIRED_H}.`)
    items.value = results
  }

  const removeItem = (name: string) => {
    const idx = items.value.findIndex(i => i.name === name)
    if (idx !== -1) {
      const item = items.value[idx]
      if (item) {
        try {
          URL.revokeObjectURL(item.url)
        } catch {}
      }
      items.value.splice(idx, 1)
    }
  }

  type CreateBannerSuccess = { id: string }
  type CreateBannerError = { message?: string; statusMessage?: string }

  const { compressImage } = useImageCompress()

  const blobToBase64 = (blob: Blob): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = e => reject(e)
      reader.readAsDataURL(blob)
    })

  const save = async () => {
    if (!title.value.trim()) return alert('Title wajib diisi')

    const hasNewFile = items.value.length && !!items.value[0]?.file
    if (!props.id) {
      // create mode: require image
      if (!hasNewFile) return alert('Minimal pilih 1 gambar')
    }
    if (items.value.some(i => i.file && !i.valid))
      return alert(`Pastikan semua gambar berukuran ${REQUIRED_W}x${REQUIRED_H}`)

    let image: string | undefined
    if (hasNewFile) {
      const first = items.value[0]!
      const blob = await compressImage(first.file!, { quality: 0.6, type: 'image/jpeg' })
      image = await blobToBase64(blob)
    }

    const payload: any = {
      title: title.value,
      active: active.value,
      link: link.value,
      ...(image ? { image } : {}),
    }

    const { create, update } = useBanners()
    const res = props.id
      ? await update(props.id, payload)
      : await create(payload)

    if (!res.ok) {
      const msg = res.error?.statusMessage || res.error?.message || 'Gagal menyimpan banner'
      return alert(msg)
    }

    if (!props.id) {
      // reset only for create mode
      title.value = ''
      link.value = ''
      active.value = true
      revokeAllURLs()
      items.value = []
    }
    alert('Banner tersimpan')
  }

  // Prefill existing image when provided via props.initial
  if (props.initial?.image) {
    items.value = [
      {
        name: 'existing-image',
        url: props.initial.image,
        valid: true,
        existing: true,
      },
    ]
  }
</script>

<template>
  <section class="mx-auto max-w-4xl p-6">
    <header class="mb-6">
      <h1 class="text-2xl font-bold">Banner Slider</h1>
      <p class="text-sm text-gray-500">Tambah banner baru</p>
    </header>

    <form class="space-y-5" @submit.prevent="save">
      <div>
        <label class="mb-1 block text-sm font-medium">Title</label>
        <input v-model="title" class="w-full rounded border p-2" placeholder="Judul banner" />
      </div>

      <div>
        <label class="mb-1 block text-sm font-medium">Link (opsional)</label>
        <input v-model="link" class="w-full rounded border p-2" placeholder="https://..." />
      </div>

      <div>
        <label class="mb-1 block text-sm font-medium">Gambar</label>
        <input ref="fileEl" type="file" class="hidden" accept="image/*" @change="onFilesChange" />
        <!-- Dropzone -->
        <div
          class="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-6 text-center transition"
          :class="
            dropActive ? 'border-[#7c4dff] bg-[#7c4dff]/5' : 'border-gray-300 hover:bg-gray-50'
          "
          @click="browse"
          @dragover.prevent="dropActive = true"
          @dragleave.prevent="dropActive = false"
          @drop="onDrop"
        >
          <svg
            class="mb-2 h-8 w-8 text-gray-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6h.1a5 5 0 011 9.9M15 13l-3-3-3 3m3-3v12"
            />
          </svg>
          <div class="text-sm">
            <span class="font-medium text-[#7c4dff]">Klik untuk pilih</span>
            atau drag and drop
          </div>
          <div class="text-xs text-gray-500">
            Wajib ukuran {{ REQUIRED_W }}x{{ REQUIRED_H }}. Hanya 1 file.
          </div>
        </div>

        <div v-show="previews.length" class="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div
            v-for="p in previews"
            :key="p.name"
            class="overflow-hidden rounded border"
            :class="p.valid ? 'border-gray-200' : 'border-red-400'"
          >
            <div class="relative">
              <img :src="p.url" :alt="p.name" class="h-28 w-full object-cover" />
              <button
                type="button"
                class="absolute top-1 right-1 rounded bg-black/60 px-1.5 py-0.5 text-xs text-white hover:bg-black/70"
                @click="removeItem(p.name)"
              >
                Hapus
              </button>
            </div>
            <div class="flex items-center justify-between px-2 py-1 text-xs">
              <span class="truncate text-gray-600">{{ p.name }}</span>
              <span :class="p.valid ? 'text-green-600' : 'text-red-600'">
                {{ p.width }}x{{ p.height }}
              </span>
            </div>
            <div v-show="!p.valid" class="bg-red-50 px-2 py-1 text-[10px] text-red-700">
              Dimensi wajib {{ REQUIRED_W }}x{{ REQUIRED_H }}
            </div>
          </div>
        </div>
      </div>

      <div class="flex items-center gap-2">
        <input id="active" v-model="active" type="checkbox" class="h-4 w-4" />
        <label for="active" class="text-sm">Active</label>
      </div>

      <div class="pt-2">
        <button type="submit" class="rounded bg-[#7c4dff] px-4 py-2 text-white hover:opacity-95">
          {{ props.id ? 'Update' : 'Simpan' }}
        </button>
      </div>
    </form>
  </section>
</template>
