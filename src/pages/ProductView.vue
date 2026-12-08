<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import type { AvailabilityStatus } from '@shared/types/Product'
import AppBreadcrumb from '@/components/AppBreadcrumb.vue'
import ErrorState from '@/components/ErrorState.vue'
import ProductCarousel from '@/components/ProductCarousel.vue'
import StarRating from '@/components/StarRating.vue'
import { useProduct } from '@/composables/useProduct'
import { formatPrice, originalPrice } from '@/utils/format'

const route = useRoute()
// computed : suit route.params.id, qui est réactif
const productId = computed(() => String(route.params.id))
const { product, loading, error, fetchProduct } = useProduct(productId)

// Record<AvailabilityStatus, string> : TypeScript vérifie qu'aucun statut n'est oublié
const availabilityClasses: Record<AvailabilityStatus, string> = {
  'In Stock': 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  'Low Stock': 'bg-amber-50 text-amber-800 ring-amber-600/20',
  'Out of Stock': 'bg-red-50 text-red-700 ring-red-600/20',
}
</script>

<template>
  <ErrorState v-if="error" :message="error" @retry="fetchProduct()" />

  <div v-else-if="loading" class="animate-pulse">
    <p class="sr-only" role="status">Loading product…</p>
    <div aria-hidden="true">
      <div class="h-4 w-64 rounded bg-stone-200"></div>
      <div class="mt-6 grid gap-8 md:grid-cols-2 lg:gap-12">
        <div class="aspect-square rounded-2xl bg-stone-200"></div>
        <div class="flex flex-col gap-4">
          <div class="h-9 w-3/4 rounded bg-stone-200"></div>
          <div class="h-5 w-1/3 rounded bg-stone-200"></div>
          <div class="h-10 w-1/4 rounded bg-stone-200"></div>
          <div class="h-24 w-full rounded bg-stone-200"></div>
        </div>
      </div>
    </div>
  </div>

  <article v-else-if="product">
    <AppBreadcrumb :category="product.category" :title="product.title" />

    <div class="mt-6 grid gap-8 md:grid-cols-2 lg:gap-12">
      <ProductCarousel
        :title="product.title"
        :thumbnail="product.thumbnail"
        :images="product.images"
      />

      <div class="flex flex-col gap-6">
        <div>
          <p
            v-if="product.brand"
            class="text-sm font-medium tracking-wide text-brand-600 uppercase"
          >
            {{ product.brand }}
          </p>
          <h1 class="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">{{ product.title }}</h1>
          <div class="mt-3 flex items-center gap-2">
            <StarRating :rating="product.rating" />
            <span class="text-sm text-stone-500">({{ product.reviews.length }} reviews)</span>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <p class="text-3xl font-bold">{{ formatPrice(product.price) }}</p>
          <template v-if="product.discountPercentage >= 1">
            <p class="text-lg text-stone-400 line-through">
              <span class="sr-only">Original price: </span>
              {{ formatPrice(originalPrice(product.price, product.discountPercentage)) }}
            </p>
            <span class="rounded-full bg-brand-50 px-2.5 py-1 text-sm font-semibold text-brand-700">
              Save {{ Math.round(product.discountPercentage) }}%
            </span>
          </template>
        </div>

        <p
          class="inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ring-1 ring-inset"
          :class="availabilityClasses[product.availabilityStatus]"
        >
          <span class="size-1.5 rounded-full bg-current" aria-hidden="true"></span>
          {{ product.availabilityStatus }} · {{ product.stock }} left
        </p>

        <p class="leading-relaxed text-stone-600">{{ product.description }}</p>

        <dl class="divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white text-sm">
          <div class="flex justify-between gap-4 px-4 py-3">
            <dt class="text-stone-500">Shipping</dt>
            <dd class="text-right font-medium">{{ product.shippingInformation }}</dd>
          </div>
          <div class="flex justify-between gap-4 px-4 py-3">
            <dt class="text-stone-500">Warranty</dt>
            <dd class="text-right font-medium">{{ product.warrantyInformation }}</dd>
          </div>
          <div class="flex justify-between gap-4 px-4 py-3">
            <dt class="text-stone-500">Returns</dt>
            <dd class="text-right font-medium">{{ product.returnPolicy }}</dd>
          </div>
        </dl>

        <ul v-if="product.tags.length > 0" class="flex flex-wrap gap-2" aria-label="Tags">
          <li
            v-for="tag in product.tags"
            :key="tag"
            class="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600"
          >
            #{{ tag }}
          </li>
        </ul>
      </div>
    </div>
  </article>
</template>
