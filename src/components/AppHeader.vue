<template>
  <header class="bg-gray-800 text-white p-4">
    <nav class="flex items-center justify-between container mx-auto">
      <RouterLink to="/" class="text-2xl font-bold hover:underline">My Store</RouterLink>
      <ul class="flex space-x-4">
        <li>
          <RouterLink to="/" class="hover:underline">Products</RouterLink>
        </li>
        <li>
          <RouterLink to="/cart" class="hover:underline">Cart</RouterLink>
        </li>
      </ul>
    </nav>
  </header>
</template>
