import { ref } from 'vue'
import type { Product, ProductsResponse } from '@shared/types/Product'

export function useProducts() {
  const products = ref<Product[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchProducts = async () => {
    loading.value = true
    error.value = null
    try {
      const response = await fetch('https://dummyjson.com/products')
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data: ProductsResponse = await response.json()
      products.value = data.products
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'An unknown error occurred'
    } finally {
      loading.value = false
    }
  }
  fetchProducts()
  return { products, loading, error, fetchProducts }
}
