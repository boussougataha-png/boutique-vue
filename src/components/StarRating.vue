<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  rating: number
}>()

// Largeur de la couche d'étoiles jaunes : 4.5 / 5 → 90 %
const percent = computed(() => Math.min(Math.max(props.rating / 5, 0), 1) * 100)
const starPath =
  'M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401Z'
</script>

<template>
  <div class="flex items-center gap-1.5">
    <div class="relative flex" aria-hidden="true">
      <div class="flex text-stone-300">
        <svg
          v-for="n in 5"
          :key="n"
          viewBox="0 0 20 20"
          fill="currentColor"
          class="size-4 shrink-0"
        >
          <path :d="starPath" />
        </svg>
      </div>
      <div
        class="absolute inset-0 flex overflow-hidden text-amber-400"
        :style="{ width: `${percent}%` }"
      >
        <svg
          v-for="n in 5"
          :key="n"
          viewBox="0 0 20 20"
          fill="currentColor"
          class="size-4 shrink-0"
        >
          <path :d="starPath" />
        </svg>
      </div>
    </div>
    <span class="text-sm text-stone-600">
      <span class="sr-only">Rated </span>{{ rating.toFixed(1)
      }}<span class="sr-only"> out of 5</span>
    </span>
  </div>
</template>
