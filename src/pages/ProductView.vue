<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ProductCarousel from '@/components/ProductCarousel.vue'
import AppBreadcrumb from '@/components/AppBreadcrumb.vue'
import { useProduct } from '@/composables/useProduct'

const route = useRoute()
// computed : suit route.params.id, qui est réactif
const productId = computed(() => String(route.params.id))
const { product, loading, error, fetchProduct } = useProduct(productId)
</script>

<template>
  <div class="productView">
    <div v-if="error" class="text-red-500">
      <span role="alert">Error: {{ error }}</span>
      <button
        type="button"
        class="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        @click="fetchProduct()"
      >
        Retry
      </button>
    </div>
    <div v-else-if="loading" class="text-gray-700">
      <p role="status">Loading product...</p>
    </div>
    <div v-else-if="product" class="mt-8">
      <AppBreadcrumb :category="product.category" :title="product.title" />
      <h1 class="text-2xl font-bold my-4">{{ product.title }}</h1>
      <div class="flex flex-col md:flex-row gap-4">
        <ProductCarousel
          :title="product.title"
          :thumbnail="product.thumbnail"
          :images="product.images"
        />
        <div class="flex flex-col gap-2">
          <p>{{ product.description }}</p>
          <p class="text-xl font-bold">${{ product.price.toFixed(2) }}</p>
          <p>Rating: {{ product.rating }} / 5</p>
          <p>{{ product.availabilityStatus }} ({{ product.stock }} left)</p>
        </div>
      </div>
    </div>
  </div>
</template>
