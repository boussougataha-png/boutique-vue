import { ref, toValue, watch, type MaybeRefOrGetter } from 'vue'
import type { Product } from '@shared/types/Product'

// MaybeRefOrGetter : accepte une valeur simple, une ref, ou une fonction (getter).
// Avec une ref ou un getter, le produit est rechargé quand l'id change.
export function useProduct(id: MaybeRefOrGetter<string | number>) {
  const product = ref<Product | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchProduct = async () => {
    loading.value = true
    error.value = null
    try {
      // toValue : lit la valeur actuelle, que id soit une valeur, une ref ou un getter
      const response = await fetch(`https://dummyjson.com/products/${toValue(id)}`)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data: Product = await response.json()
      product.value = data
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'An unknown error occurred'
    } finally {
      loading.value = false
    }
  }

  // immediate: true → lance aussi le fetch tout de suite, pas seulement au prochain changement
  watch(
    () => toValue(id),
    () => {
      void fetchProduct()
    },
    { immediate: true },
  )

  return { product, loading, error, fetchProduct }
}
