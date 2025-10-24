<script lang="ts" setup>
  const menuNavigations = ref<
    {
      title: string
      link: string
    }[]
  >([
    {
      title: 'About Us',
      link: '/',
    },
    {
      title: 'Influencer',
      link: '/',
    },
    {
      title: 'Package',
      link: '/',
    },
    {
      title: 'Campaign',
      link: '/',
    },
  ])
</script>

<template>
  <header class="grid w-full grid-cols-3 gap-2 p-5 shadow-2xl">
    <div class="title justify-left flex items-center">
      <img alt="Logo Dapur Buzzer" src="/logo.svg" />
    </div>

    <nav aria-label="Main navigation" class="flex items-center justify-center">
      <ul class="flex gap-6">
        <li v-for="(menu, i) in menuNavigations" :key="i" class="inline-block">
          <nuxt-link
            :to="menu.link"
            class="inline-block cursor-pointer text-lg text-white transition-transform duration-300 hover:scale-[1.05]"
          >
            <span
              class="inline-block transform transition-transform duration-300 group-hover:scale-[1.05]"
            >
              {{ menu.title }}
            </span>
          </nuxt-link>
        </li>
      </ul>
    </nav>

    <nav aria-label="User navigation" class="flex items-center justify-end">
      <ul class="flex">
        <li class="inline-block">
          <nuxt-link
            class="inline-block cursor-pointer text-lg text-white transition-transform duration-300 hover:scale-[1.05]"
            to="/"
          >
            <span
              class="inline-block transform transition-transform duration-300 group-hover:scale-[1.05]"
            >
              Join Influencer
            </span>
          </nuxt-link>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
  header {
    background-color: #7c4dff;
  }

  .title img {
    height: 50px;
  }
</style>
