<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{
  title: string
  thumbnail: string
  images: string[]
}>()

// computed : recalculé automatiquement quand les props changent
const allImages = computed(() => [props.thumbnail, ...props.images])

const selectedImage = ref(props.thumbnail)

// watch : quand on change de produit, on remet la première image
watch(
  () => props.thumbnail,
  (thumbnail) => {
    selectedImage.value = thumbnail
  },
)
</script>

<template>
  <div class="flex w-full flex-col gap-4">
    <div class="aspect-square overflow-hidden rounded-2xl border border-stone-200 bg-white">
      <img
        :src="selectedImage"
        :alt="title"
        width="600"
        height="600"
        class="size-full object-contain p-8"
      />
    </div>
    <ul class="flex gap-3 overflow-x-auto p-1">
      <!-- index dans la clé : la miniature peut aussi apparaître dans images -->
      <li v-for="(image, index) in allImages" :key="`${index}-${image}`" class="shrink-0">
        <button
          type="button"
          :aria-label="`Show image ${index + 1} of ${title}`"
          :aria-pressed="image === selectedImage"
          class="block overflow-hidden rounded-xl border-2 bg-white transition-colors"
          :class="
            image === selectedImage ? 'border-brand-600' : 'border-stone-200 hover:border-stone-400'
          "
          @click="selectedImage = image"
        >
          <img :src="image" alt="" width="80" height="80" class="size-20 object-contain p-1" />
        </button>
      </li>
    </ul>
  </div>
</template>
