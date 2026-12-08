<template>
  <header class="sticky top-0 z-10 border-b border-stone-200 bg-white/80 backdrop-blur">
    <nav
      aria-label="Main"
      class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6"
    >
      <RouterLink
        :to="{ name: 'Home' }"
        class="flex items-center gap-2.5 rounded-lg text-lg font-bold tracking-tight"
      >
        <span
          class="grid size-8 place-items-center rounded-lg bg-brand-600 text-white"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            class="size-5"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
            />
          </svg>
        </span>
        My Store
      </RouterLink>

      <ul class="flex items-center gap-1 text-sm font-medium">
        <li>
          <!-- exact-active-class : style appliqué quand on est exactement sur cette route
               (RouterLink ajoute aussi aria-current="page" tout seul) -->
          <RouterLink
            :to="{ name: 'Home' }"
            class="rounded-lg px-3 py-2 text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900"
            exact-active-class="bg-stone-100 text-stone-900"
          >
            Products
          </RouterLink>
        </li>
        <li>
          <RouterLink
            to="/cart"
            class="flex items-center gap-1.5 rounded-lg px-3 py-2 text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900"
            exact-active-class="bg-stone-100 text-stone-900"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.75"
              class="size-5"
              aria-hidden="true"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
              />
            </svg>
            Cart
          </RouterLink>
        </li>
      </ul>
    </nav>
  </header>
</template>
