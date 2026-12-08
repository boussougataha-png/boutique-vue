<script setup lang="ts">
import { formatCategory } from '@/utils/format'

defineProps<{
  category?: string
  title?: string
}>()

const chevronPath =
  'M8.22 5.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 10 8.22 6.28a.75.75 0 0 1 0-1.06Z'
</script>

<template>
  <nav aria-label="Breadcrumb">
    <ol class="flex flex-wrap items-center gap-1.5 text-sm text-stone-500">
      <li>
        <RouterLink :to="{ name: 'Home' }" class="rounded hover:text-stone-900"
          >Products</RouterLink
        >
      </li>
      <!-- Pas encore de route /category : la catégorie est affichée en texte simple -->
      <li v-if="category" class="flex items-center gap-1.5 capitalize">
        <svg
          viewBox="0 0 20 20"
          fill="currentColor"
          class="size-4 text-stone-400"
          aria-hidden="true"
        >
          <path fill-rule="evenodd" clip-rule="evenodd" :d="chevronPath" />
        </svg>
        {{ formatCategory(category) }}
      </li>
      <li v-if="title" class="flex min-w-0 items-center gap-1.5">
        <svg
          viewBox="0 0 20 20"
          fill="currentColor"
          class="size-4 text-stone-400"
          aria-hidden="true"
        >
          <path fill-rule="evenodd" clip-rule="evenodd" :d="chevronPath" />
        </svg>
        <span aria-current="page" class="truncate font-medium text-stone-900">{{ title }}</span>
      </li>
    </ol>
  </nav>
</template>
