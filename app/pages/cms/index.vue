<script lang="ts" setup>
  import { useAuthStore } from '~/stores/auth'

  definePageMeta({
    layout: 'cms',
  })

  const email = ref<string | null>(null)
  const password = ref<string | null>(null)
  const auth = useAuthStore()

  type LoginSuccess = {
    token: string
    user: {
      id: string
      email: string
      role: string
    }
  }
  type LoginError = { statusCode?: number; statusMessage?: string; message?: string }

  const login = async () => {
    if (!email.value || !password.value) return alert('Email or Password is required')

    const res = await apiPost<LoginSuccess, LoginError>(
      '/api/auth/login',
      {
        email: email.value,
        password: password.value,
      },
      {
        showLoading: true,
        loadingMessage: 'Sign in...',
      },
    )

    if (!res.ok) {
      const msg = res.error?.statusMessage || res.error?.message || 'Login gagal'
      return alert(msg)
    }

    auth.setAuth(res.data.token, res.data.user)
    await navigateTo('/cms/dashboard')
  }
</script>

<template>
  <div class="flex h-screen items-center justify-center bg-[#7c4dff]">
    <form class="w-96 rounded-lg bg-white p-8 shadow-md" @submit.prevent="login">
      <h2 class="mb-6 text-center text-2xl font-bold">Login</h2>
      <input
        v-model="email"
        class="mb-4 w-full rounded border p-2 focus:ring focus:ring-blue-300 focus:outline-none"
        placeholder="Email"
        type="email"
      />
      <input
        v-model="password"
        class="mb-6 w-full rounded border p-2 focus:ring focus:ring-blue-300 focus:outline-none"
        placeholder="Password"
        type="password"
      />
      <button
        class="w-full cursor-pointer rounded bg-[#7c4dff] py-2 text-white transition"
        type="submit"
      >
        Masuk
      </button>
    </form>
  </div>
</template>

<style scoped></style>
