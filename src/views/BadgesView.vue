<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { BADGES, BADGE_CATEGORIES } from '../data/badges.js'
import { useBadgeStore } from '../store/badgeStore.js'
import { useDbStore } from '../store/dbStore.js'
import AppIcon from '../components/AppIcon.vue'
import BadgeCategoryBar from '../components/badges/BadgeCategoryBar.vue'
import BadgeDetailModal from '../components/badges/BadgeDetailModal.vue'
import BadgeIcon from '../components/badges/BadgeIcon.vue'
import IconButton from '../components/IconButton.vue'

const router      = useRouter()
const badgeStore  = useBadgeStore()
const dbStore     = useDbStore()
const { getBadgeProgress } = badgeStore

const userBadges    = ref([])
const stats         = ref(null)
const selectedBadge = ref(null)
const showModal     = ref(false)
const root          = ref(null)
const top           = ref(null)
const summary       = ref(null)
const activeId      = ref(null)
const summaryGone   = ref(false)

// Active category = last section whose top has crossed under the sticky bars
function updateActive() {
  const offset = (top.value?.offsetHeight ?? 0) + 16
  let current = null
  for (const cat of categories.value) {
    const el = document.getElementById(cat.id)
    if (el && el.getBoundingClientRect().top <= offset) current = cat.id
  }
  activeId.value = current
  summaryGone.value = (summary.value?.getBoundingClientRect().bottom ?? 0) <= (top.value?.offsetHeight ?? 0)
}

function scrollToCategory(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

let resizeObserver
onMounted(() => {
  window.addEventListener('scroll', updateActive, { passive: true })
  resizeObserver = new ResizeObserver(() => {
    root.value?.style.setProperty('--top-height', `${top.value.offsetHeight}px`)
    updateActive()
  })
  resizeObserver.observe(top.value)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateActive)
  resizeObserver?.disconnect()
})

onMounted(async () => {
  const [b, s] = await Promise.all([badgeStore.fetchUserBadges(), dbStore.fetchProfileStats()])
  userBadges.value = b
  stats.value      = s

  if ((await badgeStore.syncStatBadges(s)).length) userBadges.value = await badgeStore.fetchUserBadges()
})

// Badge enrichi avec unlockedAt si débloqué
function enrichBadge(badge) {
  const unlocked = userBadges.value.find(b => b.id === badge.id)
  return { ...badge, unlockedAt: unlocked?.unlockedAt ?? null }
}

function slugify(name) {
  return name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

// Badges groupés par catégorie
const categories = computed(() =>
  BADGE_CATEGORIES.map(cat => {
    const badges = BADGES.filter(b => b.category === cat.name).map(enrichBadge)
    return { ...cat, id: `cat-${slugify(cat.name)}`, badges, unlocked: badges.filter(b => b.unlockedAt).length }
  })
)

function progressPercent(badge) {
  const p = getBadgeProgress(badge.id, stats.value)
  return p ? Math.min(Math.round((p.current / p.target) * 100), 100) : null
}

function openBadge(badge) {
  selectedBadge.value = badge
  showModal.value     = true
}

const selectedProgress = computed(() =>
  selectedBadge.value && !selectedBadge.value.unlockedAt
    ? getBadgeProgress(selectedBadge.value.id, stats.value)
    : null
)

const unlockedCount = computed(() => userBadges.value.length)
const percent = computed(() => Math.round((unlockedCount.value / BADGES.length) * 100))
</script>

<template>
  <div ref="root" class="badges">
    <div ref="top" class="badges__top">
    <header class="badges__header">
      <div class="badges__header-row">
        <div class="badges__heading">
          <IconButton icon="arrow-left" label="Retour" variant="bare" light @click="router.back()" />
          <h1 class="badges__title">Badges</h1>
        </div>
        <div class="badges__total">
          <span class="badges__total-value">{{ unlockedCount }}<span class="badges__total-max"> / {{ BADGES.length }}</span></span>
          <span class="badges__total-label badges__total-label--count">badges obtenus</span>
        </div>
      </div>
      <div class="badges__progress">
        <div class="badges__bar"><div class="badges__fill" :style="{ width: `${percent}%` }" /></div>
        <span class="badges__total-label badges__total-label--bar">badges obtenus</span>
      </div>
    </header>
    <BadgeCategoryBar
      :categories="categories"
      :active="activeId"
      class="badges__nav"
      :class="{ 'badges__nav--shown': summaryGone }"
      @select="scrollToCategory"
    />
    </div>

    <main class="badges__main">
      <section ref="summary" class="badges__summary" aria-label="Résumé par catégorie">
        <a
          v-for="cat in categories"
          :key="cat.name"
          :href="`#${cat.id}`"
          class="badges__tile"
          :style="{ '--cat-color': cat.color }"
          @click.prevent="scrollToCategory(cat.id)"
        >
          <span class="badges__tile-name">{{ cat.name }}</span>
          <span class="badges__tile-count">{{ cat.unlocked }}<span class="badges__tile-max"> / {{ cat.badges.length }}</span></span>
          <span class="badges__tile-bar"><span class="badges__tile-fill" :style="{ width: `${Math.round(cat.unlocked / cat.badges.length * 100)}%` }" /></span>
        </a>
      </section>

      <section v-for="cat in categories" :id="cat.id" :key="cat.name" class="badges__category" :style="{ '--cat-color': cat.color }">
        <div class="badges__category-title">
          <h2 class="badges__category-name">{{ cat.name }}</h2>
          <span class="badges__category-bar"><span class="badges__category-fill" :style="{ width: `${Math.round(cat.unlocked / cat.badges.length * 100)}%` }" /></span>
          <span class="badges__category-count">{{ cat.unlocked }} / {{ cat.badges.length }}</span>
        </div>

        <div class="badges__grid">
          <button
            v-for="badge in cat.badges"
            :key="badge.id"
            class="badges__item"
            :class="{ 'badges__item--locked': !badge.unlockedAt }"
            :aria-label="badge.label"
            :style="{ '--cat-color': cat.color }"
            @click="openBadge(badge)"
          >
            <BadgeIcon :badge="badge" :locked="!badge.unlockedAt" class="badges__item-icon" />
            <span class="badges__item-label">{{ badge.label }}</span>

            <span v-if="badge.unlockedAt" class="badges__item-state badges__item-state--done">
              <AppIcon name="check" :width="14" :height="14" />
              Obtenu
            </span>
            <span v-else-if="progressPercent(badge) !== null" class="badges__item-progress">
              <span class="badges__item-bar"><span class="badges__item-fill" :style="{ width: `${progressPercent(badge)}%` }" /></span>
              <span class="badges__item-percent">{{ progressPercent(badge) }}%</span>
            </span>
            <span v-else class="badges__item-state">
              <AppIcon name="lock" :width="12" :height="12" />
              À débloquer
            </span>
          </button>
        </div>
      </section>
    </main>

    <BadgeDetailModal
      :show="showModal"
      :badge="selectedBadge"
      :progress="selectedProgress"
      @close="showModal = false"
    />
  </div>
</template>

<style lang="scss" scoped>
.badges {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;

  &__top {
    position: sticky;
    top: 0;
    z-index: 10;
  }

  &__header {
    display: flex;
    flex-direction: column;
    gap: $gap-sm;
    padding: calc(#{$padding-xl} + env(safe-area-inset-top)) $padding-md $padding-md;
    background: $black;
    color: $bg;
  }

  &__header-row {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
  }

  &__heading {
    display: flex;
    align-items: center;
    gap: $gap-xs;
    margin-left: -4px; // cancels the bare IconButton padding so the arrow lines up with the content edge
  }

  &__title {
    @include title-xxxl;
    line-height: 0.9;
  }

  &__total {
    display: flex;
    align-items: flex-end;
    gap: $gap-sm;
  }

  &__total-value {
    @include title-xxxl;
    line-height: 0.9;
  }

  &__total-max {
    @include title-xl;
    opacity: 0.6;
  }

  &__total-label {
    @include text-xs;
    opacity: 0.75;

    &--count { display: none; }
  }

  &__progress {
    display: flex;
    align-items: center;
    gap: $gap-sm;
  }

  &__bar {
    flex: 1;
    height: 8px;
    border-radius: $radius-xs;
    background: rgba($bg, 0.2);
    overflow: hidden;
  }

  &__fill {
    height: 100%;
    background: $error-light;
  }

  &__summary {
    display: none;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: $gap-sm;
  }

  &__tile {
    display: flex;
    flex-direction: column;
    gap: $gap-xs;
    padding: $padding-sm;
    border-radius: $radius-xs;
    background: var(--cat-color);
    color: $white;
    text-decoration: none;
  }

  &__tile-name {
    @include title-lg;
    line-height: 1;
  }

  &__tile-count {
    @include title-xxxl;
    line-height: 0.9;
  }

  &__tile-max {
    @include title-lg;
    opacity: 0.8;
  }

  &__tile-bar {
    height: 6px;
    border-radius: $radius-xs;
    background: rgba($white, 0.3);
    overflow: hidden;
  }

  &__tile-fill {
    display: block;
    height: 100%;
    background: $white;
  }

  &__main {
    display: flex;
    flex-direction: column;
    gap: $gap-xl;
    padding: $padding-lg $padding-md 0;
    @include nav-safe-bottom;
  }

  &__category {
    display: flex;
    flex-direction: column;
    gap: $gap-sm;
    scroll-margin-top: calc(var(--top-height, 0px) + #{$padding-md});
  }

  &__category-title {
    display: flex;
    align-items: center;
    gap: $gap-sm;
    padding-bottom: $padding-xs;
    border-bottom: $border-lg solid $black;
  }

  &__category-name {
    @include title-lg;
    display: flex;
    align-items: center;
    gap: $gap-xs;

    &::before {
      content: '';
      width: 12px;
      height: 12px;
      border-radius: $radius-xs;
      background: var(--cat-color);
    }
  }

  &__category-bar {
    flex: 1;
    height: 6px;
    border-radius: $radius-xs;
    background: $border-color;
    overflow: hidden;
  }

  &__category-fill {
    display: block;
    height: 100%;
    background: var(--cat-color);
  }

  &__category-count {
    @include text-xs;
    color: $muted;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: $gap-xs;
  }

  &__item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: $gap-xs;
    min-height: 148px;
    padding: $padding-sm $padding-xxs $padding-xs;
    background: $surface;
    border: $border-md solid $surface;
    border-radius: $radius-sm;
    color: $text-color;
    text-align: center;
    transition: border-color 0.15s;

    &:active { border-color: $black; }

    &--locked {
      background: transparent;
      border-color: $border-color;
      color: $muted;
    }
  }

  &__item-icon { --badge-icon-size: 64px; }

  &__item-label {
    @include title-sm;
    flex: 1;
    line-height: 1.05;
    text-transform: uppercase;
    hyphens: auto;
  }

  &__item-state {
    @include text-xxs;
    display: flex;
    align-items: center;
    gap: $gap-xxs;
    color: $muted;

    &--done {
      font-weight: 600;
      color: $accent;
    }
  }

  &__item-progress {
    display: flex;
    align-items: center;
    gap: $gap-xs;
    width: 100%;
  }

  &__item-bar {
    flex: 1;
    height: 6px;
    border-radius: $radius-xs;
    background: $border-color;
    overflow: hidden;
  }

  &__item-fill {
    display: block;
    height: 100%;
    background: var(--cat-color);
  }

  &__item-percent {
    @include text-xxs;
    font-weight: 600;
    color: $muted;
  }
}

@media (min-width: $bp-laptop) {
  .badges {
    &__nav:not(&__nav--shown) { display: none; }

    &__header {
      gap: $gap-md;
      padding: calc(#{$padding-xl} + env(safe-area-inset-top)) $padding-xxl $padding-lg;
    }

    &__title { @include display-xs; }
    &__total-value { @include display-xs; }
    &__total-max { @include title-xxxl; }
    &__total-label { @include text-sm; }
    &__total-label--count { display: inline; padding-bottom: $padding-xs; }
    &__total-label--bar { display: none; }
    &__bar { height: 10px; }

    &__main {
      width: 100%;
      max-width: 1440px;
      margin: 0 auto;
      gap: $gap-xl;
      padding: $padding-xl $padding-xxl 0;
      @include nav-safe-bottom($padding-xl);
    }

    &__summary { display: grid; }

    &__category-name { @include title-xl; }
    &__category-count { @include text-sm; }

    &__tile { padding: $padding-md; }
    &__tile-name { @include title-xl; }
    &__tile-count { @include display-xs; }
    &__tile-max { @include title-xl; }

    &__grid {
      grid-template-columns: repeat(8, minmax(0, 1fr));
      gap: $gap-sm;
    }
  }
}
</style>
