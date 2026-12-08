<script setup lang="ts">
import type { Product } from '@shared/types/Product'
import StarRating from '@/components/StarRating.vue'
import { formatCategory, formatPrice, originalPrice } from '@/utils/format'

defineProps<{
  product: Product
}>()
</script>

<template>
  <!-- "Stretched link" : le ::after du lien couvre toute la carte (cliquable partout),
       mais il n'y a qu'un seul lien pour les lecteurs d'écran et le clavier -->
  <article
    class="group relative flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-200 hover:-translate-y-0.5 hover:shadow-lg has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-brand-600"
  >
    <div class="relative aspect-square bg-stone-100">
      <img
        :src="product.thumbnail"
        alt=""
        loading="lazy"
        width="300"
        height="300"
        class="size-full object-contain p-6 mix-blend-multiply transition duration-300 group-hover:scale-105"
      />
      <span
        v-if="product.discountPercentage >= 1"
        class="absolute top-3 left-3 rounded-full bg-brand-600 px-2 py-0.5 text-xs font-semibold text-white"
      >
        -{{ Math.round(product.discountPercentage) }}%
      </span>
    </div>

    <div class="flex flex-1 flex-col gap-1.5 p-4">
      <p class="text-xs font-medium tracking-wide text-brand-600 uppercase">
        {{ formatCategory(product.category) }}
      </p>
      <h2 class="line-clamp-2 leading-snug font-semibold text-stone-900">
        <RouterLink
          :to="{ name: 'Product', params: { id: product.id } }"
          class="after:absolute after:inset-0 focus-visible:outline-none"
        >
          {{ product.title }}
        </RouterLink>
      </h2>
      <p class="line-clamp-2 text-sm text-stone-500">{{ product.description }}</p>

      <div class="mt-auto flex items-end justify-between gap-2 pt-3">
        <p class="flex items-baseline gap-2">
          <span class="text-lg font-bold text-stone-900">{{ formatPrice(product.price) }}</span>
          <span v-if="product.discountPercentage >= 1" class="text-sm text-stone-400 line-through">
            <span class="sr-only">Original price: </span>
            {{ formatPrice(originalPrice(product.price, product.discountPercentage)) }}
          </span>
        </p>
        <StarRating :rating="product.rating" />
      </div>
    </div>
  </article>
</template>
