# Progression

Projet d'entraînement pour remise à niveau Vue 3 (mission site de réservation d'hôtels :
Vue 3 + legacy Vue 2, TypeScript, GraphQL, Node). L'entretien du 30/11/2026 s'est bien passé ;
objectif maintenant : être à l'aise pour un éventuel test technique / coding game la semaine du 07/12/2026.

## Plan (une étape à la fois, dans l'ordre)

1. Structure (main.ts, App.vue, router, stores) + ménage du template.
2. Catalogue : composable `useProducts()` (refs products / loading / error), `ProductCard.vue` (props typées), grille + états chargement / erreur.
3. Vue Router : fiche produit `/products/:id` (`useRoute`, composable `useProduct`), page 404, lazy loading des routes.
4. Panier Pinia (setup store : items, total, add, remove) + composant quantité avec `defineModel` + compteur dans le header.
5. Slots (BaseCard / Modal), provide / inject, watch / watchEffect (recherche avec debounce).
6. Tests : Vitest + test-utils sur ProductCard et le store panier ; un test Playwright du parcours.
7. GraphQL : bases (query, mutation, schéma) + client Vue (useQuery / useMutation).

## Où j'en suis (à mettre à jour à chaque fin d'étape)

- ✅ Étape 1 : structure, AppHeader / AppFooter, Tailwind v4, alias `@shared`
- ✅ 2a `useProducts`, ✅ 2b `ProductCard`
- ✅ 2c états chargement / erreur / vide (HomeView + ProductCardSkeleton avec `aria-hidden` + texte `sr-only`)
- ✅ 3a fiche produit `/products/:id` : `useProduct(MaybeRefOrGetter)` + `watch` + `toValue`, ProductCarousel (computed + watch), AppBreadcrumb
- 🟡 3b page 404 (catch-all) : en cours (le fil d'Ariane pointe vers `/category/...` qui n'existe pas)
- À noter pour l'étape 6 : le test unitaire d'App fait un vrai appel réseau (fetch à mocker)

## Avant le test technique : quiz d'entretien

- ref vs reactive ; computed vs watch ; réactivité Vue 3 (Proxy) vs Vue 2 (defineProperty)
- Options API vs Composition API ; Vuex vs Pinia ; migration Vue 2 → 3
- Organisation des composables ; optimiser une page lente ; import statique vs lazy loading des routes
- Coding game : algo JS/TS chronométré (tableaux, chaînes, map/filter/reduce, Map) + mini-composant Vue en live (liste filtrable, fetch avec chargement, formulaire validé)
