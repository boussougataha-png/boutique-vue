<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <section class="mx-auto flex max-w-lg flex-col items-center py-16 text-center">
    <p class="text-sm font-semibold text-brand-600">404</p>
    <h1 class="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Page not found</h1>
    <p class="mt-4 text-stone-600">Sorry, we couldn’t find the page you’re looking for:</p>
    <code
      class="mt-3 rounded-lg bg-stone-100 px-3 py-1.5 font-mono text-sm break-all text-stone-800"
      >{{ route.fullPath }}</code
    >
    <!-- :to (avec les deux-points) : Vue évalue l'objet JS au lieu de passer une chaîne brute -->
    <RouterLink :to="{ name: 'Home' }" class="btn-primary mt-8">Back to products</RouterLink>
  </section>
</template>
