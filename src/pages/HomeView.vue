<script setup lang="ts">
import ErrorState from '@/components/ErrorState.vue'
import ProductCard from '@/components/ProductCard.vue'
import ProductCardSkeleton from '@/components/ProductCardSkeleton.vue'
import { useProducts } from '@/composables/useProducts'

const { products, loading, error, fetchProducts } = useProducts()
</script>

<template>
  <section aria-labelledby="products-heading">
    <header class="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 id="products-heading" class="text-3xl font-bold tracking-tight sm:text-4xl">
          Our products
        </h1>
        <p class="mt-2 text-stone-600">Hand-picked essentials, delivered to your door.</p>
      </div>
      <p v-if="!loading && !error && products.length > 0" class="text-sm text-stone-500">
        {{ products.length }} products
      </p>
    </header>

    <ErrorState v-if="error" :message="error" @retry="fetchProducts" />

    <div v-else class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <template v-if="loading">
        <p class="sr-only" role="status">Loading products…</p>
        <ProductCardSkeleton v-for="n in 8" :key="n" aria-hidden="true" />
      </template>
      <p
        v-else-if="products.length === 0"
        class="col-span-full rounded-2xl border border-dashed border-stone-300 p-12 text-center text-stone-500"
      >
        No products available right now.
      </p>
      <template v-else>
        <ProductCard v-for="product in products" :key="product.id" :product="product" />
      </template>
    </div>
  </section>
</template>
