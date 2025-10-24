<script lang="ts" setup>
  const dataInfluencer = ref<{ name: string; instagram: string; followers: number }[]>([
    {
      name: 'Zaskia Luhut',
      instagram: 'zas.lhut_09',
      followers: 12000,
    },
    {
      name: 'Zaskia Luhut',
      instagram: 'zas.lhut_09',
      followers: 12000,
    },
    {
      name: 'Amelia Sarah',
      instagram: 'amelia_sarah',
      followers: 70000,
    },
    {
      name: 'Rifman Aldi',
      instagram: 'maman.aldi',
      followers: 34000,
    },
    {
      name: 'Rena Zisky',
      instagram: 'renren.Z',
      followers: 7000,
    },
    {
      name: 'Mufi Alubis',
      instagram: 'al_alu88',
      followers: 9000,
    },
    {
      name: 'Audrey Cintya',
      instagram: 'Drey_Tya',
      followers: 500000,
    },
    {
      name: 'Reynard Alfarofi',
      instagram: 'reYnadAlfarofi',
      followers: 7000000,
    },
  ])
</script>

<template>
  <section aria-label="Influencer" class="grid grid-cols-1 gap-6 p-10">
    <h2 class="grid grid-cols-2 items-center">
      <span class="text-3xl font-semibold">Rekomendasi Influencer</span>
      <span class="flex items-center justify-end">
        <nuxt-link to="/">Lihat Semua</nuxt-link>
      </span>
    </h2>
    <div class="grid grid-cols-8 gap-6">
      <div
        v-for="(influencer, i) in dataInfluencer"
        :key="i"
        class="rounded-2xl border-1 p-5 shadow-md"
      >
        <div class="flex items-center justify-center">
          <img
            :alt="influencer.name"
            :src="`https://ui-avatars.com/api/?name=${influencer.name}&background=7c4dff&color=fff`"
            class="mx-auto mb-3 h-24 w-24 rounded-full object-cover"
          />
        </div>

        <h3 class="flex justify-center text-lg font-semibold">
          {{ influencer.name }}
        </h3>

        <div class="mb-5 flex items-center justify-center gap-2 text-gray-600">
          <Icon class="text-xl text-pink-500" name="uil:instagram" />
          <span class="text-sm font-medium">
            {{ influencer.followers.toLocaleString() }} followers
          </span>
        </div>

        <button
          class="w-full transform cursor-pointer rounded border text-center hover:bg-[#7c4dff] hover:text-white"
        >
          Book Now
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped></style>
