<script lang="ts" setup>
  definePageMeta({ layout: 'cms', title: 'Dashboard' })
</script>

<template>
  <div class="mx-auto max-w-5xl p-6">
    <h1 class="mb-6 text-3xl font-bold">CMS Dashboard</h1>
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <NuxtLink to="/cms/banners" class="rounded-lg border p-4 transition hover:shadow">
        <h2 class="text-xl font-semibold">Banner Slider</h2>
        <p class="text-sm text-gray-500">Kelola slide banner</p>
      </NuxtLink>
      <NuxtLink to="/cms/about" class="rounded-lg border p-4 transition hover:shadow">
        <h2 class="text-xl font-semibold">About Us</h2>
        <p class="text-sm text-gray-500">Kelola konten profil</p>
      </NuxtLink>
      <NuxtLink to="/cms/influencers" class="rounded-lg border p-4 transition hover:shadow">
        <h2 class="text-xl font-semibold">Influencer</h2>
        <p class="text-sm text-gray-500">Tambah & daftar influencer</p>
      </NuxtLink>
      <NuxtLink to="/cms/packages" class="rounded-lg border p-4 transition hover:shadow">
        <h2 class="text-xl font-semibold">Package</h2>
        <p class="text-sm text-gray-500">Kelola paket</p>
      </NuxtLink>
    </div>
  </div>
</template>
