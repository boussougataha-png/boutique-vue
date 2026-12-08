<script setup lang="ts">
import ProductCard from '@/components/ProductCard.vue';
import ProductCardSkeleton from '@/components/ProductCardSkeleton.vue';
import { useProducts } from '@/composables/useProducts'

const { products, loading, error, fetchProducts } = useProducts()
</script>
<template>
  <div class="home">
    <h1 class="text-2xl font-bold mb-4">Welcome to the Home Page</h1>
    <div v-if="error" class="text-red-500">
      <span role="alert">Error: {{ error }}</span>
      <button @click="fetchProducts" type="button"
        class="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">Retry</button>
    </div>
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8">
      <template v-if="loading">
        <p class="text-gray-700 sr-only" role="status">Loading products...</p>
        <ProductCardSkeleton v-for="n in 16" :key="n" aria-hidden="true" />
      </template>
      <p v-else-if="products.length === 0" class="text-gray-700 col-span-full">No products available.</p>
      <template v-else>
        <ProductCard v-for="product in products" :key="product.id" :product="product" />
      </template>
    </div>
  </div>
</template>
