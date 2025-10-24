<script lang="ts" setup>
  const { isLoading, message } = storeToRefs(useLoadingStore())
</script>

<template>
  <div id="global-loader-root">
    <transition name="fade">
      <div v-show="isLoading" class="fixed inset-0 z-50 grid place-items-center bg-black/40">
        <div class="rounded-xl bg-white px-4 py-3 shadow">
          <div class="flex items-center gap-3">
            <svg class="h-5 w-5 animate-spin" viewBox="0 0 24 24">
              <circle cx="12" cy="12" fill="none" r="10" stroke="currentColor" />
            </svg>
            <span>{{ message || 'Loading...' }}</span>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>
