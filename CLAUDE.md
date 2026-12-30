# Darts Math Counter — Instructions Claude

## Stack

- **Vue 3** avec `<script setup>` + Composition API (pas d'Options API)
- **Vue Router 5** — historique `createWebHistory`, base `/darts-trainer/`
- **Pinia** — gestion d'état, tous les stores utilisent la setup syntax (`defineStore` avec une fonction)
- **Supabase** (`@supabase/supabase-js`) — auth + base de données + RLS
- **SCSS** — variables globales dans `src/styles/_variables.scss`, mixins disponibles partout
- **Vite** — pas de TypeScript, tout en `.js` / `.vue`

## Structure du projet

```
src/
  components/        # Composants réutilisables (ex: AppButton, AppIcon, AppModal)
    x01/             # Sous-composants spécifiques au jeu X01
    checkout-streak/ # Sous-composants du mode Checkout Streak (panneau, fléchettes, récap)
    badges/          # Sous-composants spécifiques aux badges
  views/             # Pages entières, une par route
  store/             # État global : authStore.js, dbStore.js, badgeStore.js, gameStore.js
  composables/       # Logique réutilisable : useX01.js, useWarmup.js, useDarts.js, useCheckoutStreak.js, useProReplay.js
  data/              # Données statiques : badges.js, gameModes.js, proMatches.js
  lib/               # Clients externes : supabase.js
  utils/             # Fonctions pures partagées : formatDuration.js
  styles/            # SCSS global : _variables.scss, _fonts.scss, _base.scss, _reset.scss
  router/index.js    # Définition des routes + guard d'auth
```

## Conventions de code

- **Langue** : les commentaires et les noms de variables/fonctions sont en **anglais**
- **SCSS** : BEM pour les classes (`.block__element--modifier`), styles `scoped` dans les composants
- **Icônes** : toujours via `<AppIcon name="..." />` — les icônes sont définies dans `AppIconDefs.vue` avec `fill="currentColor"`, uniquement Font Awesome Free
- **Composants** : découper en sous-composants dès qu'une section est significative ou réutilisable
- **Imports** : chemins relatifs explicites (pas d'alias `@`)

## Boutons

- **Boutons d'action avec texte** : toujours `AppButton` (`size` big/small/md/cta, `variant` primary/secondary/ghost/surface/link, `tone`, `color` pour une CSS var dynamique, `block`, `icon`/`iconEnd`, `align`). Ne pas recréer de `<button>` stylé à la main ; pas de hack `:deep(.btn)`.
- **Boutons icône seule** (fermer, retour, supprimer…) : `IconButton` (`variant` bare/surface/outline/translucent/filled, `size`, `light` pour fond sombre, `label` obligatoire).
- Les widgets spécifiques (pads de saisie, tuiles, onglets, steppers, lignes de liste) restent des `<button>` dédiés.
- Ne jamais surcharger `display`/`width`/`height` d'un `AppButton` depuis le parent (conflit de spécificité) : envelopper dans un `<div>` pour la visibilité/layout.
- Toute variante ou tout ton ajouté doit être montré dans la section « Boutons » de `/dev`.

## SCSS — variables, typographie et responsive

Toutes les variables et mixins sont disponibles globalement dans les `<style scoped>` (injectés via `vite.config.js`). Ne jamais définir de valeurs brutes pour les couleurs, espacements, tailles de police ou rayons — utiliser exclusivement les variables de `_variables.scss`.

### Variables disponibles

```scss
// Couleurs
$bg, $surface, $border-color, $orange, $accent, $error, $muted, $text-color, $white, $blue ...

// Espacements (padding et gap)
$padding-xxs / xs / sm / md / lg / xl / xxl
$gap-xxs / xs / sm / md / lg / xl / xxl

// Rayons
$radius-xs / sm / lg / pill

// Lettrage
$tracking-sm / lg

// Bordures
$border-sm / md / lg
```

### Typographie — mixins obligatoires

Ne jamais écrire `font-size`, `font-weight` ou `font-family` directement. Utiliser les mixins de `_fonts.scss` :

```scss
// Corps de texte (Barlow regular)
@include text-xxs / xs / sm / md / lg / xl / xxl

// Titres (Barlow Condensed extrabold, capitales)
@include title-xxs / sm / md / lg / xl / xxl / xxxl

// Grands affichages (scores, chiffres — Barlow Condensed extrabold)
@include display-xs / sm / md / lg / xl
```

### Responsive — media queries

Les breakpoints sont définis dans `_variables.scss` :

```scss
$bp-mobile: 480px;
$bp-tablet: 768px;
$bp-laptop: 1025px;
$bp-desktop: 1280px;
```

Toujours utiliser ces variables dans les media queries, jamais de valeurs brutes :

```scss
// ✅ correct
@media (min-width: $bp-laptop) {
  .block { @include title-lg; }
}

// ❌ interdit
@media (min-width: 1024px) {
  .block { font-size: 18px; }
}
```

Le responsive est **mobile-first** : styles de base pour mobile, overrides dans `@media (min-width: $bp-laptop)`. Les media queries sont placées à la fin du bloc `<style scoped>`, regroupées en un seul bloc par breakpoint.

### Structure des vues — layout de base

Toutes les vues pleine page suivent ce patron (inspiré de `LobbyView`) :

Le bas de page des vues avec BottomNav se réserve **toujours** via le mixin
`nav-safe-bottom($extra)` (défini dans `_variables.scss`) — il ajoute la hauteur
réelle de la nav (`$bottom-nav-height`) + `env(safe-area-inset-bottom)`. Ne jamais
coder en dur `calc($padding-xxl + 64px)`.
Les vues sans BottomNav (`meta: { hideNav: true }` : réglages et écrans de jeu)
utilisent `safe-bottom($extra)`, qui ne réserve que la safe-area iOS.

```scss
.ma-vue {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  margin: 0 auto;
  padding: $padding-lg $padding-md 0;
  gap: $gap-md; // ou $gap-lg selon le contenu
  @include nav-safe-bottom; // $extra par défaut = $padding-xxl
}

@media (min-width: $bp-laptop) {
  .ma-vue {
    padding: $padding-xxl $padding-xxl 0; // padding uniforme sur grand écran
    @include nav-safe-bottom($padding-xl);

    // Monter d'un niveau tous les mixins de typo présents dans la vue :
    // text-sm → text-md, title-sm → title-md, title-md → title-lg, etc.
    &__label  { @include text-md; }
    &__title  { @include title-lg; }
  }
}
```

**Règle typo responsive** : dans le bloc `@media (min-width: $bp-laptop)`, chaque élément texte monte d'un échelon dans sa famille de mixin (`text-sm` → `text-md`, `title-md` → `title-lg`, `display-sm` → `display-md`, etc.).

## Store et données

Tous les stores utilisent Pinia avec la **setup syntax**. Dans les composants, toujours appeler `useXxxStore()` dans `<script setup>`, jamais en dehors.

- `useAuthStore` — `user`, `profile`, `isAuth`, `loading` + fonctions auth Supabase
- `useDbStore` — toutes les requêtes Supabase (fetch/save), jamais dans les vues directement
- `useBadgeStore` — logique de déblocage des badges
- `useGameStore` — état de la partie en cours (`gameSettings`)

Le router est une exception : Pinia n'est pas disponible au top-level du fichier, donc `useXxxStore()` est appelé **dans** `beforeEach`.

## Supabase / BDD

- RLS activée sur toutes les tables — chaque policy utilise `auth.uid()`
- Schéma de référence dans `supabase_schema.sql` à la racine
- Pour toute nouvelle table, ajouter le SQL correspondant dans `supabase_schema.sql`
- Les requêtes Supabase vont dans `dbStore.js`, pas dans les composants

## Routing

- Routes protégées par défaut — `meta: { public: true }` pour les routes publiques
- `meta: { hideNav: true }` pour masquer la BottomNav (vues de jeu)
- La BottomNav a 5 onglets : Accueil (`/`), Jouer (`/play`), Tournoi (`/tournaments`), Stats (`/stats`), Profil (`/profile`)

## Intégration depuis Claude Design

Quand tu intègres des écrans ou éléments issus de Claude Design (onglet « Nouvelle DA ») :

1. **Réutiliser d'abord** les composants déjà présents (`AppTabs`, `SectionTitle`, `StatCell`, `AppButton`…) et les mettre à la charte Nouvelle DA (variante, props ou restyle) plutôt que d'en recréer.
2. **Si ce n'est pas possible**, construire un nouveau composant (réutilisable, dans le bon sous-dossier de `components/`).
3. **Supprimer ce qui n'est plus utile** après l'intégration : composants orphelins, variantes et styles morts, icônes et imports inutilisés (vérifier par grep qu'aucun autre usage ne subsiste).

## Vue /dev (playground)

`src/views/DevView.vue` est un playground accessible uniquement en mode dev via `/dev`. **Chaque nouvelle vue doit y être référencée.**

- L'ajouter dans la liste `views` (section "Vues") pour y accéder en un clic
- Si la vue dépend de données réelles (store, auth, BDD), ajouter aussi une **preview plein écran avec données fictives** — via des props mock optionnelles sur la vue, court-circuitant le store uniquement quand elles sont présentes
- Le bouton "Fermer" de la preview est positionné en `position: fixed` avec la classe `dev__close-preview`

## Mode « Bats un pro »

- Mode à part (ne pas l'intégrer au 501) : `ProMatchesView` (choix du match + sets à gagner) → `ProMatchGameView`. Réutilise `useX01` avec 2 joueurs (humain + pro) ; le pro est piloté par `useProReplay` via `applyVolley`.
- Les matchs sont dans `src/data/proMatches.js`. Une volée est soit une chaîne de fléchettes (`"T20 T20 19"`, rejouée fléchette par fléchette), soit un total (rejouée d'un coup).
  - Fléchettes : `scripts/build-pro-match-pdc.mjs` à partir du déroulé copié depuis pdc.tv (HTML non commité). À préférer. La finale 2026 a été lue directement dans le DOM de la page ; la manche 2 du set 4, absente de pdc.tv, reste en total.
  - Totaux : `scripts/build-pro-match.mjs` à partir des scores restants par visite (Flashscore, onglet « Déroulement du match »), bruts dans `scripts/raw/`.
- Les manches perdues par le pro sont incomplètes, et les manches au-delà du vrai match n'existent pas : elles sont simulées fléchette par fléchette (précision au triple `TREBLE_HIT_RATE` calée sur les moyennes réelles, % checkout du tournoi `tournamentCheckoutPct`).
- Un badge « trophée » par match (`badgeId`), débloqué uniquement en format complet (`setsToWin` du vrai match).

## Ce qu'il ne faut pas faire

- Ne pas utiliser l'Options API Vue
- Ne pas utiliser `storeToRefs` ou déstructurer directement un store Pinia (perd la réactivité) — accéder via `store.prop`
- Ne pas créer de fichiers TypeScript
- Ne pas utiliser d'alias `@` pour les imports
- Ne pas installer de librairies sans en discuter d'abord
- Ne pas laisser de code mort, d'imports inutilisés, de variables non utilisées
- Ne pas ajouter de commentaires évidents — seulement quand le "pourquoi" est non-évident
