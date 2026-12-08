<template>
  <!-- Même gabarit que ProductCard pour éviter un saut de mise en page au chargement -->
  <div
    class="flex animate-pulse flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white"
  >
    <div class="aspect-square bg-stone-200"></div>
    <div class="flex flex-col gap-2 p-4">
      <div class="h-3 w-1/3 rounded bg-stone-200"></div>
      <div class="h-5 w-3/4 rounded bg-stone-200"></div>
      <div class="h-4 w-full rounded bg-stone-200"></div>
      <div class="h-4 w-5/6 rounded bg-stone-200"></div>
      <div class="mt-3 flex justify-between">
        <div class="h-6 w-1/4 rounded bg-stone-200"></div>
        <div class="h-4 w-1/3 rounded bg-stone-200"></div>
      </div>
    </div>
  </div>
</template>
