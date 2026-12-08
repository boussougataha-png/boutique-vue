<script setup lang="ts">
import type { Product } from '@shared/types/Product'
defineProps<{
  product: Product
}>()
</script>
<template>
  <article class="border rounded-lg p-4 hover:shadow-lg transition-shadow">
    <img :src="product.thumbnail" :alt="product.title" loading="lazy" class="w-full object-contain h-48 mb-2" />
    <h2 class="text-lg font-semibold mb-1">
      <RouterLink :to="`/products/${product.id}`">{{ product.title }}</RouterLink>
    </h2>
    <p class="text-gray-700 mb-2 line-clamp-3">{{ product.description }}</p>
    <p class="text-gray-900 font-bold">${{ product.price }}</p>
    <p class="text-sm text-gray-500">{{ product.category }}</p>
  </article>
</template>
