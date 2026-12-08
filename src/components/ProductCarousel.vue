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
  <div class="flex flex-col gap-4 w-full md:w-1/2">
    <img
      :src="selectedImage"
      :alt="title"
      width="500"
      height="500"
      class="w-full max-w-[500px] aspect-square object-contain"
    />
    <ul class="flex gap-2 overflow-x-auto">
      <li v-for="(image, index) in allImages" :key="image" class="shrink-0">
        <button
          type="button"
          :aria-label="`Show image ${index + 1} of ${title}`"
          :aria-pressed="image === selectedImage"
          class="rounded-lg border-2"
          :class="image === selectedImage ? 'border-blue-500' : 'border-transparent'"
          @click="selectedImage = image"
        >
          <img :src="image" alt="" class="w-24 h-24 object-cover rounded-lg" />
        </button>
      </li>
    </ul>
  </div>
</template>
