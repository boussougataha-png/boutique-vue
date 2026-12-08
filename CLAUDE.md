# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Boutique Vue : projet d'entraînement Vue 3. Plan, avancement et quiz : `docs/progression.md` (à mettre à jour en fin d'étape).

## Stack
Vue 3 + Vite, TypeScript strict (`noUncheckedIndexedAccess`), Pinia, Vue Router (routes lazy dans `src/router/index.ts`), Tailwind v4.
Données : https://dummyjson.com/products (plus tard NestJS + PostgreSQL + GraphQL).
Code dans `src/` (`pages/`, `components/`, `composables/`, `stores/`, `router/`), types partagés dans `shared/types/`. Alias `@/` → `src/`, `@shared/` → `shared/`.

## Commandes
- `npm run dev` / `npm run build` (inclut type-check) / `npm run type-check`
- `npm run lint` (oxlint + eslint, avec `--fix`) / `npm run check:lint` (sans fix, utilisé en CI) / `npm run format`
- `npm run test:unit` (Vitest, un passage) / `npm run test:watch` ; tests dans `src/**/__tests__/` ; un seul fichier : `npx vitest run src/__tests__/App.spec.ts`
- CI (`.github/workflows/ci.yml`, sur PR et push `main`) : check:lint → type-check → test:unit → build-only
- `npm run test:e2e` (Playwright, dans `e2e/` ; `npx playwright install` au premier lancement)

## Conventions
- Composition API uniquement, `<script setup lang="ts">`, props et emits typés.
- Appels API dans des composables (`src/composables/`), jamais dans les composants ; toujours exposer `loading` et `error`.
- Commits conventionnels : `feat:`, `fix:`, `refactor:`, `test:`, `docs:`, `chore:`, `ci:`.
- Après chaque étape : lint, type-check, tests.

## Modes de travail
**Apprentissage (par défaut)** : coach, pas développeur. Je code moi-même ; n'écris pas le code des exercices.
Me traiter en débutant : expliquer la notion depuis zéro, donner l'objectif, laisser coder. Si je bloque : squelette à trous.
En review : bugs, typage, bonnes pratiques Vue 3, accessibilité, perf ; expliquer pourquoi + une question de compréhension.

**Agent (quand j'écris « mode agent »)** : tu codes en suivant le flow :
branche `type/sujet` → code → lint + type-check + tests → commit conventionnel → push → PR (`gh pr create`) → CI verte.

Réponses concises, en français, ton informel.
