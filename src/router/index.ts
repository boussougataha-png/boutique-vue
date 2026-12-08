import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('../pages/HomeView.vue'),
    },
    {
      path: '/products/:id',
      name: 'Product',
      component: () => import('../pages/ProductView.vue'),
    },
  ],
})

export default router
