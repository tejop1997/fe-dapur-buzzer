<script lang="ts" setup>
  const auth = useAuthStore()
  const sidebarOpen = ref(false)
  const route = useRoute()
  const router = useRouter()

  const pageTitle = computed(() => (route.meta?.title as string) || 'CMS')
  useHead(() => ({ title: `${pageTitle.value} • CMS` }))

  const breadcrumbs = computed(() => {
    const parts = route.path.split('/').filter(Boolean)
    const segs = parts[0] === 'cms' ? parts.slice(1) : parts
    const acc: { to: string; label: string; exists: boolean }[] = []
    let path = parts[0] === 'cms' ? '/cms' : ''
    let prev = parts[0] === 'cms' ? 'cms' : ''
    for (const p of segs) {
      if (p === 'undefined') continue
      path += `/${p}`
      const label = p.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
      // Heuristic: dynamic id segment after 'banners' should not be a link; 'edit' can be a link
      const exists = prev === 'banners' && p !== 'edit' ? false : true
      acc.push({ to: path, label, exists })
      prev = p
    }
    return acc
  })

  const links = [
    { to: '/cms/dashboard', label: 'Dashboard', icon: 'home' },
    { to: '/cms/banners', label: 'Banner Slider', icon: 'image' },
    { to: '/cms/about', label: 'About Us', icon: 'info' },
    { to: '/cms/influencers', label: 'Influencers', icon: 'users' },
    { to: '/cms/packages', label: 'Packages', icon: 'box' },
  ]

  const isLoginPage = computed(() => route.path === '/cms')
  const isActive = (to: string) => route.path === to

  const logout = async () => {
    auth.clearAuth()
    await navigateTo('/cms')
  }
</script>

<template>
  <common-loading />
  <div class="min-h-screen bg-gray-50">
    <template v-if="!isLoginPage">
      <!-- Top bar (mobile) -->
      <header class="sticky top-0 z-30 border-b bg-white px-4 py-3 shadow-sm lg:hidden">
        <div class="flex items-center justify-between">
          <button class="rounded p-2 hover:bg-gray-100" @click="sidebarOpen = !sidebarOpen">
            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div class="font-semibold">CMS</div>
          <button class="rounded bg-gray-100 px-3 py-1 text-sm hover:bg-gray-200" @click="logout">Logout</button>
        </div>
      </header>

      <div class="mx-auto flex max-w-7xl gap-6 px-4 py-6 lg:px-8">
        <!-- Sidebar -->
        <aside
          class="w-64 shrink-0 rounded-lg border bg-white p-4 shadow-sm lg:block"
          :class="{ hidden: !sidebarOpen, block: sidebarOpen, 'lg:block': true }"
        >
          <div class="mb-4">
            <div class="text-lg font-semibold">CMS Menu</div>
            <div class="text-xs text-gray-500">{{ auth.user?.email || 'Guest' }}</div>
          </div>
          <nav class="space-y-1">
            <NuxtLink
              v-for="l in links"
              :key="l.to"
              :to="l.to"
              class="flex items-center gap-2 rounded px-3 py-2 text-sm hover:bg-gray-100"
              :class="isActive(l.to) ? 'bg-[#7c4dff]/10 text-[#7c4dff] font-medium' : 'text-gray-700'"
              @click="sidebarOpen = false"
            >
              <svg v-if="l.icon === 'home'" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l9-9 9 9M4 10v10a1 1 0 001 1h4m10-11v10a1 1 0 01-1 1h-4m-6 0h6" />
              </svg>
              <svg v-else-if="l.icon === 'image'" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5h16v14H4zM4 15l4-4 3 3 5-5 4 4" />
              </svg>
              <svg v-else-if="l.icon === 'info'" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10" stroke-width="2" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8h.01M11 12h2v6h-2z" />
              </svg>
              <svg v-else-if="l.icon === 'users'" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20v-2a4 4 0 00-3-3.87M7 20v-2a4 4 0 013-3.87M15 7a3 3 0 11-6 0 3 3 0 016 0zM19 8a2 2 0 11-4 0 2 2 0 014 0zM5 8a2 2 0 104 0 2 2 0 00-4 0z" />
              </svg>
              <svg v-else-if="l.icon === 'box'" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7l9-4 9 4-9 4-9-4zm0 0v10l9 4 9-4V7" />
              </svg>
              <span>{{ l.label }}</span>
            </NuxtLink>
          </nav>

          <div class="mt-6 border-t pt-4">
            <button class="w-full rounded bg-gray-800 px-3 py-2 text-sm text-white hover:bg-gray-700" @click="logout">
              Logout
            </button>
          </div>
        </aside>

        <!-- Content -->
        <main class="flex-1">
          <div class="mb-4 hidden items-center justify-between lg:flex">
            <div class="flex items-center gap-3">
              <button
                v-if="breadcrumbs.length > 1"
                class="rounded border px-3 py-1.5 text-sm hover:bg-gray-50"
                @click="router.back()"
              >
                ← Back
              </button>
              <nav class="text-sm text-gray-500">
                <NuxtLink to="/cms" class="hover:underline">CMS</NuxtLink>
                <span v-for="(b, i) in breadcrumbs" :key="b.to">
                  <span class="mx-2">/</span>
                  <NuxtLink v-if="b.exists" :to="b.to" class="hover:underline">{{ b.label }}</NuxtLink>
                  <span v-else>{{ b.label }}</span>
                </span>
              </nav>
            </div>
            <h1 class="text-xl font-semibold text-gray-800">{{ pageTitle }}</h1>
          </div>
          <slot />
        </main>
      </div>
    </template>

    <!-- Login page content area without nav/sidebar -->
    <template v-else>
      <slot />
    </template>
  </div>
</template>

<style scoped></style>
