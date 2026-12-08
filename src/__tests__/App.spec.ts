import { describe, it, expect, vi, afterEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import App from '../App.vue'

describe('App', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('affiche la page d’accueil', async () => {
    // 1. PRÉPARER
    const fakeFetch = vi.fn<() => Promise<Pick<Response, 'ok' | 'json'>>>().mockResolvedValue({
      ok: true,
      json: async () => ({ products: [] }),
    })
    vi.stubGlobal('fetch', fakeFetch)

    const router = createRouter({
      history: createMemoryHistory(),
      routes: [{ path: '/', name: 'Home', component: () => import('../pages/HomeView.vue') }],
    })
    router.push('/')
    await router.isReady()

    // 2. AGIR
    const wrapper = mount(App, { global: { plugins: [router] } })
    await flushPromises()

    // 3. VÉRIFIER
    expect(wrapper.text()).toContain('Welcome to the Home Page')
    expect(fakeFetch).toHaveBeenCalledWith('https://dummyjson.com/products')
  })
})
