<script lang="ts" setup>
  definePageMeta({ layout: 'cms', title: 'About Us' })
</script>

<template>
  <section class="mx-auto max-w-4xl p-6">
    <header class="mb-4 flex items-center justify-between">
      <h1 class="text-2xl font-bold">About Us</h1>
      <button class="rounded bg-[#7c4dff] px-4 py-2 text-white">Simpan</button>
    </header>

    <div class="space-y-3">
      <input class="w-full rounded border p-2" placeholder="Judul" />
      <textarea class="h-40 w-full rounded border p-2" placeholder="Deskripsi"></textarea>
    </div>
  </section>
</template>
