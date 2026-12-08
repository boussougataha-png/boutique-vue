<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue'
import AppHeader from '@/components/AppHeader.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <!-- Lien d'évitement : permet aux utilisateurs clavier de sauter la navigation -->
    <a
      href="#main"
      class="sr-only rounded-lg bg-white px-4 py-2 font-medium shadow focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
    >
      Skip to content
    </a>
    <AppHeader />
    <main
      id="main"
      tabindex="-1"
      class="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:py-12"
    >
      <RouterView />
    </main>
    <AppFooter />
  </div>
</template>
