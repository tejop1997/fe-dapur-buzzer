<script lang="ts" setup>
  const { list } = useBanners()
  const slides = ref<{ image: string; title: string; loaded: boolean }[]>([])
  const active = ref(0)
  let timer: number | null = null

  async function fetchSlides() {
    const res = await list()
    if (!res.ok) return
    const items = (res.data || []).filter(b => b.active)
    slides.value = items.map(b => ({ image: b.image, title: b.title, loaded: false }))
  }

  onMounted(async () => {
    await fetchSlides()
    timer = window.setInterval(() => {
      if (!slides.value.length) return
      active.value = (active.value + 1) % slides.value.length
    }, 4000)
  })

  onUnmounted(() => {
    if (timer) window.clearInterval(timer)
  })
</script>

<template>
  <section aria-label="Banner utama" class="relative h-[1188px] w-full overflow-hidden">
    <div v-if="!slides.length" class="absolute inset-0 animate-pulse bg-gray-200" />
    <div v-else>
      <div
        v-for="(s, i) in slides"
        :key="i"
        :class="active === i ? 'opacity-100' : 'opacity-0'"
        class="absolute inset-0 transition-opacity duration-1000"
      >
        <img
          :alt="s.title"
          :src="s.image"
          class="h-full w-full object-cover"
          @load="s.loaded = true"
        />
        <div v-show="!s.loaded" class="absolute inset-0 animate-pulse bg-gray-200" />
        <div class="absolute inset-0 flex flex-col items-center justify-center text-white">
        </div>
      </div>
    </div>
  </section>
</template>
