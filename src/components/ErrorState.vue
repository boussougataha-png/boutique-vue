<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string
    message: string
  }>(),
  { title: 'Something went wrong' },
)

const emit = defineEmits<{
  retry: []
}>()
</script>

<template>
  <div
    class="mx-auto flex max-w-md flex-col items-center gap-4 rounded-2xl border border-red-200 bg-red-50 p-8 text-center"
  >
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      class="size-10 text-red-500"
      aria-hidden="true"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
      />
    </svg>
    <div role="alert">
      <p class="font-semibold text-red-900">{{ title }}</p>
      <p class="mt-1 text-sm text-red-700">{{ message }}</p>
    </div>
    <button type="button" class="btn-primary" @click="emit('retry')">Try again</button>
  </div>
</template>
