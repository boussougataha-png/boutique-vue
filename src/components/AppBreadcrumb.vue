<script setup lang="ts">
defineProps<{
  category?: string,
  title?: string,
}>()
</script>
<template>
  <nav aria-label="Breadcrumb" class="flex items-center space-x-2 text-gray-600">
    <ol class="flex items-center space-x-2">
      <li class="flex items-center">
        <RouterLink to="/" class="hover:underline">Home</RouterLink>
      </li>
      <li v-if="category" class="flex items-center">
        <span>/</span>
        <RouterLink :to="`/category/${category}`" class="hover:underline">{{ category }}</RouterLink>
      </li>
      <li v-if="title" class="flex items-center">
        <span>/</span>
        <span aria-current="page" class="text-lg font-bold">{{ title }}</span>
      </li>
    </ol>
  </nav>
</template>
