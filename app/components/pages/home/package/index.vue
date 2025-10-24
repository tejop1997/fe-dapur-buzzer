<script lang="ts" setup>
  const dataPackage = ref<
    {
      title: string
      price: number
      product: string
      minFolowers: number
    }[]
  >([
    {
      title: 'Promote 10 Micro Influencer',
      price: 1500000,
      product: 'Story Instagram',
      minFolowers: 10000,
    },
    {
      title: 'Produk Review 10 Micro Influencer',
      price: 2000000,
      product: 'Konten Story Minimal 3 Slide',
      minFolowers: 10000,
    },
    {
      title: 'Endorsement 10 Micro Influencer',
      price: 2500000,
      product: 'Foto Feed Minimal Stay 7 Hari',
      minFolowers: 10000,
    },
    {
      title: 'Bundle TikTok + Instagram Story 10 Micro Influencer',
      price: 3500000,
      product: 'Kombinasi TikTok Video 60 Detik + IG Story',
      minFolowers: 10000,
    },
    {
      title: 'Kampanye Viral 100 Micro Influence',
      price: 25000000,
      product: 'Kondisi Khusus Konten (feed atau video 60 detik)',
      minFolowers: 10000,
    },
  ])
</script>

<template>
  <section aria-label="Package Dapur Buzzer" class="p-10">
    <h2 class="mb-5 w-full text-3xl font-semibold">Package</h2>
    <div class="grid grid-cols-5 gap-10">
      <div v-for="(packaged, i) in dataPackage" :key="i" class="rounded border-2 p-5">
        <h3 class="h-20 text-center text-lg font-semibold text-gray-900">
          {{ packaged.title }}
        </h3>
        <hr />
        <div class="h-[150px]">
          <blockquote class="text-md mt-3 font-semibold">
            Price: {{ packaged.price.toLocaleString() }}
          </blockquote>
          <blockquote class="text-md mt-3 font-semibold">
            Benefit: {{ packaged.product }}
          </blockquote>
          <blockquote class="text-md mt-3 font-semibold">
            Influencer: MIN {{ packaged.minFolowers.toLocaleString() }} Followers
          </blockquote>
        </div>
        <div>
          <button
            class="flex w-full cursor-pointer items-center justify-center bg-[#7c4dff] p-2 text-white"
          >
            Pilih Product
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped></style>
