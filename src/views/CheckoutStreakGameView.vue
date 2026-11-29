<script setup>
import { ref, computed, watch, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import GameLayout from '../components/game/GameLayout.vue'
import GameHeaderButton from '../components/game/GameHeaderButton.vue'
import GameStatusBar from '../components/game/GameStatusBar.vue'
import GameInput from '../components/game/GameInput.vue'
import StreakPanel from '../components/checkout-streak/StreakPanel.vue'
import StreakRecap from '../components/checkout-streak/StreakRecap.vue'
import BadgeUnlockOverlay from '../components/BadgeUnlockOverlay.vue'
import { useGameStore } from '../store/gameStore.js'
import { useDbStore } from '../store/dbStore.js'
import { useBadgeStore } from '../store/badgeStore.js'
import { useCheckoutStreak } from '../composables/useCheckoutStreak.js'

const MISS = { type: 'miss', sector: null, pts: 0, label: 'Miss' }

const router = useRouter()
const gameStore = useGameStore()
const dbStore = useDbStore()
const badgeStore = useBadgeStore()
const newBadges = ref([])

if (!gameStore.gameSettings || gameStore.gameSettings.mode !== 'checkout-streak') {
  router.replace({ name: 'streak-settings' })
}

const settings = gameStore.gameSettings ?? {
  limit: 9,
  brackets: [[2, 40]],
  order: 'random',
  count: Infinity,
  showRoute: true,
  zen: false,
}

// Record before this session: the live record is the max of it and the current best streak
const bestEver = ref(0)
dbStore.fetchBestCheckoutStreak().then((best) => { bestEver.value = best })

const {
  target, remaining, visitDarts, visit, visitsTotal, thrown, dartsLeft, limit, locked, bust,
  streak, record, results, lastResult, gameOver, route, bracket, progress, sessionStats,
  pushDart, undo, endSession, cleanup,
} = useCheckoutStreak({ ...settings, bestEver })

watch(gameOver, async (over) => {
  if (!over || !sessionStats.value.attempts) return
  const { attempts, successes, bestStreak: best, points } = sessionStats.value
  await dbStore.saveCheckoutStreakSession({
    attempts,
    successes,
    bestStreak: best,
    points,
    // Infinity is not JSON: stored as null (no limit)
    settings: {
      limit: Number.isFinite(settings.limit) ? settings.limit : null,
      brackets: settings.brackets,
      order: settings.order,
      count: Number.isFinite(settings.count) ? settings.count : null,
      showRoute: settings.showRoute,
      zen: settings.zen,
      results: results.value,
    },
  })
  const stats = await dbStore.fetchProfileStats()
  newBadges.value = await badgeStore.checkSessionBadges(stats)
})

// With the option off, a revealed route hides again on the next dart: the player has to
// memorise it and adapt to the new score alone
const routeVisible = ref(settings.showRoute)
watch(thrown, () => { routeVisible.value = settings.showRoute })

// Like Calcul: the header and the panel turn green or red once the checkout is over
const feedback = computed(() => (lastResult.value ? (lastResult.value.success ? 'ok' : 'ko') : null))
const statusLabel = computed(() => {
  if (!lastResult.value) return `Checkout n°${progress.value.index}`
  const { success, points } = lastResult.value
  return success ? `Réussi · +${points} pt${points > 1 ? 's' : ''}` : 'Raté'
})
const countProgress = computed(() => Number.isFinite(progress.value.total)
  ? { ratio: (progress.value.index - 1) / progress.value.total, text: `${progress.value.index}/${progress.value.total}` }
  : null)
const visitLabel = computed(() => (Number.isFinite(visitsTotal) ? `Volée ${visit.value}/${visitsTotal}` : `Volée ${visit.value}`))

function backToSettings() {
  router.push({ name: 'streak-settings' })
}

onUnmounted(() => cleanup())
</script>

<template>
  <GameLayout
    v-if="gameOver"
    title="Fin de session"
    tone="wine"
    over
    @exit="backToSettings"
  >
    <template #over>
      <StreakRecap
        :session-stats="sessionStats"
        :results="results"
        :record="record"
        @restart="backToSettings"
        @home="router.push({ name: 'home' })"
      />
    </template>

    <template #modals>
      <BadgeUnlockOverlay :badges="newBadges" @done="newBadges = []" />
    </template>
  </GameLayout>

  <GameLayout
    v-else
    class="streak-game"
    title="Checkout Streak"
    tone="wine"
    :feedback="feedback"
    style="--entry-height: 52dvh"
    @exit="backToSettings"
  >
    <template #header-right>
      <GameHeaderButton icon="check" label="Terminer" @click="endSession" />
    </template>

    <template #panel>
      <StreakPanel
        :remaining="remaining"
        :target="target"
        :points="bracket?.points ?? 1"
        :route="route"
        :route-visible="routeVisible"
        :darts-left="dartsLeft"
        :darts-total="limit"
        :streak="streak"
        :record="record"
        @toggle-route="routeVisible = !routeVisible"
      />
    </template>

    <template #status>
      <GameStatusBar :label="statusLabel" :progress="countProgress">
        <span class="streak-game__visit">{{ visitLabel }}</span>
      </GameStatusBar>
    </template>

    <GameInput
      :darts="visitDarts"
      force-dart
      scored
      :bust="bust"
      :locked="locked"
      @dart="pushDart"
      @miss="pushDart(MISS)"
      @undo="undo"
    />
  </GameLayout>
</template>

<style lang="scss" scoped>
.streak-game {
  --game-color: var(--tone);

  &__visit {
    @include title-md;
    padding: $padding-xxs $padding-xs;
    border-radius: $radius-sm;
    background: $black;
    color: $white;
    white-space: nowrap;
  }
}

@media (min-width: $bp-laptop) {
  .streak-game {
    &__visit { @include title-lg; padding: $padding-xs $padding-sm; }
  }
}
</style>
