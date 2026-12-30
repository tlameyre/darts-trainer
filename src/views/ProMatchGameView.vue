<script setup>
import { computed, watch, ref, onMounted, onUnmounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from '../store/gameStore.js'
import { useAuthStore } from '../store/authStore.js'
import { useDbStore } from '../store/dbStore.js'
import { useBadgeStore } from '../store/badgeStore.js'
import { useX01 } from '../composables/useX01.js'
import { useProReplay } from '../composables/useProReplay.js'
import { buildMatchStats, checkoutPct, computePlayerStats, lastVolleyLabel, threeDartAverage, volleyDarts } from '../composables/useX01MatchStats.js'
import { getProMatch, PRO_MATCHES } from '../data/proMatches.js'
import GameInput from '../components/game/GameInput.vue'
import GameLayout from '../components/game/GameLayout.vue'
import GameHeaderButton from '../components/game/GameHeaderButton.vue'
import GameMenuModal from '../components/game/GameMenuModal.vue'
import GameStatusBar from '../components/game/GameStatusBar.vue'
import X01MatchEnd from '../components/x01/X01MatchEnd.vue'
import X01DoublesModal from '../components/x01/X01DoublesModal.vue'
import X01CheckoutModal from '../components/x01/X01CheckoutModal.vue'
import X01PlayerSplitCard from '../components/x01/X01PlayerSplitCard.vue'
import BadgeUnlockOverlay from '../components/BadgeUnlockOverlay.vue'

const PRO_INDEX = 1
const PRO_THINK_MS = 900
const PRO_DART_MS = 500

const router     = useRouter()
const gameStore  = useGameStore()
const authStore  = useAuthStore()
const dbStore    = useDbStore()
const badgeStore = useBadgeStore()

// Reloading mid-match loses the settings: back to the match list
if (gameStore.gameSettings?.mode !== 'pro') router.replace({ name: 'pro-settings' })

const settings = gameStore.gameSettings?.mode === 'pro'
  ? gameStore.gameSettings
  : { matchId: PRO_MATCHES[0].id, startScore: 501, setsToWin: 1, fullFormat: false }
const match = getProMatch(settings.matchId)

const humanName = authStore.profile?.username ?? 'Toi'
const players = [
  { name: humanName, isMe: true },
  { name: match.pro.name, isPro: true },
]

const newBadges = ref([])

const {
  volleys,
  currentDarts,
  phase,
  legRemaining,
  volleyCompleting,
  pendingDoublesPrompt,
  pendingCheckout,
  addDart,
  addMiss,
  undo,
  confirmVolleyTotal,
  bustVolley,
  confirmDoublesAttempted,
  confirmCheckout,
  startNextLeg,
  applyVolley,
  computeStatsForPlayer,
  legsForAnalysis,
  currentPlayerIndex,
  legStarterIndex,
  meIndex,
  allCompletedLegs,
  allVolleys,
  lastLegWinnerIndex,
  stats,
} = useX01({
  startScore: settings.startScore,
  // Sets are tracked by useProReplay: legs never end the match on their own
  legsToWin:  Infinity,
  players,
})

const replay = useProReplay(match, settings.setsToWin)
const matchWinner = ref(null)

function applyStarter(starter) {
  const index = starter === 'pro' ? PRO_INDEX : meIndex
  currentPlayerIndex.value = index
  legStarterIndex.value    = index
}
applyStarter(replay.beginLeg())

// ── Tour du pro : il rejoue ses vraies volées ──────────────────────────────
const proTurn     = computed(() => phase.value === 'playing' && currentPlayerIndex.value === PRO_INDEX)
const isBust      = computed(() => phase.value === 'bust')
const isLocked    = computed(() => phase.value !== 'playing' || volleyCompleting.value || proTurn.value)
const showMenu    = ref(false)
let proTimer      = null

// Recorded darts land one by one; a visit known only by its total is played at once
function throwProVolley(volley, thrown = 0) {
  const isTotal = volley.darts[0].type === 'volley'
  if (isTotal || thrown === volley.darts.length) {
    applyVolley(PRO_INDEX, volley)
    return
  }
  currentDarts.value = volley.darts.slice(0, thrown + 1)
  proTimer = setTimeout(() => {
    if (proTurn.value) throwProVolley(volley, thrown + 1)
  }, PRO_DART_MS)
}

watch(proTurn, (val) => {
  clearTimeout(proTimer)
  if (!val) return
  proTimer = setTimeout(() => {
    if (proTurn.value) throwProVolley(replay.nextProVolley(legRemaining.value))
  }, PRO_THINK_MS)
}, { immediate: true })

onBeforeUnmount(() => clearTimeout(proTimer))

// ── Enchaînement des manches et des sets ───────────────────────────────────
watch(phase, (val) => {
  if (val !== 'leg-recap') return
  const winner = replay.closeLeg(lastLegWinnerIndex.value === PRO_INDEX ? 'pro' : 'human')
  if (winner) {
    matchWinner.value = winner
    phase.value = 'game-over'
    return
  }
  startNextLeg()
  applyStarter(replay.beginLeg())
})

// ── Affichage ──────────────────────────────────────────────────────────────
const headerTitle = computed(() => `Set ${replay.setNumber.value} · Manche ${replay.legInSet.value}`)
const turnNumber  = computed(() => allVolleys[currentPlayerIndex.value].value.length + 1)
const activePlayerName = computed(() => players[currentPlayerIndex.value].name)

const currentVolleyDarts = computed(() => {
  if (isBust.value) return volleys.value[volleys.value.length - 1]?.darts ?? []
  return currentDarts.value
})

function averageLabel(idx) {
  const avg = threeDartAverage(legsForAnalysis(idx).flatMap(l => l.volleys))
  return avg == null ? '–' : avg.toFixed(1).replace('.', ',')
}

function checkoutPctLabel(idx) {
  const pct = checkoutPct(computePlayerStats(legsForAnalysis(idx), settings.startScore))
  return pct == null ? '–' : `${Math.round(pct)} %`
}

const legsInSet = (idx) => (idx === PRO_INDEX ? replay.proLegs.value : replay.humanLegs.value)

const playerCards = computed(() => players.map((p, i) => {
  const isCurrent = i === currentPlayerIndex.value
  const pVolleys  = allVolleys[i].value
  const remaining = pVolleys.filter(v => !v.bust).reduce((acc, v) => acc - v.score, settings.startScore)
  const liveDarts = isCurrent && !isBust.value && currentDarts.value.length
    ? volleyDarts({ darts: currentDarts.value })
    : 0

  return {
    name:         p.name,
    remaining:    isCurrent ? legRemaining.value : remaining,
    legsWon:      legsInSet(i),
    avgVolley:    averageLabel(i),
    lastScore:    lastVolleyLabel(pVolleys),
    totalDarts:   pVolleys.reduce((sum, v) => sum + volleyDarts(v), 0) + liveDarts,
    checkoutPct:  checkoutPctLabel(i),
    isLegStarter: i === legStarterIndex.value,
  }
}))

const setsLabel = computed(() => `Sets ${replay.humanSets.value}–${replay.proSets.value}`)

// ── Analyse de saisie : prompts doubles / checkout ─────────────────────────
const doublesPromptStartRemaining = computed(() => {
  const last = volleys.value[volleys.value.length - 1]
  return last ? legRemaining.value + (last.bust ? 0 : last.score) : null
})

// ── Fin de partie ──────────────────────────────────────────────────────────
const matchStats = computed(() => {
  if (phase.value !== 'game-over') return null
  const result = buildMatchStats({
    players:      players.map(p => ({ name: p.name, isMe: !!p.isMe })),
    legsByPlayer: players.map((_, i) => legsForAnalysis(i)),
    startScore:   settings.startScore,
  })
  return result.legs.length ? result : null
})

const resultWinnerIndex = computed(() => {
  if (matchWinner.value === 'human') return meIndex
  return matchWinner.value === 'pro' ? PRO_INDEX : null
})

const resultSubtitle = computed(() =>
  `${match.event} · sets ${replay.humanSets.value}–${replay.proSets.value}`)

function finishGame() {
  showMenu.value = false
  phase.value    = 'game-over'
}

function quitGame() {
  showMenu.value = false
  router.push({ name: 'pro-settings' })
}

watch(phase, async (val) => {
  if (val !== 'game-over') return

  if (matchWinner.value === 'human' && settings.fullFormat) {
    const trophy = await badgeStore.checkProBadge(match.badgeId)
    if (trophy.length) newBadges.value = [...newBadges.value, ...trophy]
  }

  if (!stats.value) return
  const legsPlayed = matchStats.value?.legs.length ?? 0
  await dbStore.saveX01Session({
    startScore: settings.startScore,
    legsPlayed,
    stats:      computeStatsForPlayer(meIndex),
    matchStats: matchStats.value,
    settings: {
      mode:         'pro',
      startScore:   settings.startScore,
      proMatchId:   match.id,
      humanName:    authStore.profile?.username ?? null,
      humanLegsWon: allCompletedLegs[meIndex].value.length,
      humanSets:    replay.humanSets.value,
      proSets:      replay.proSets.value,
      opponents: [{
        name:      match.pro.name,
        legsWon:   allCompletedLegs[PRO_INDEX].value.length,
        avgVolley: matchStats.value?.match[PRO_INDEX]?.average ?? null,
        isFriend:  false,
        friendId:  null,
      }],
    },
  })

  const profileStats = await dbStore.fetchProfileStats()
  const volumeBadges = await badgeStore.checkX01Badges(profileStats)
  if (volumeBadges.length) newBadges.value = [...newBadges.value, ...volumeBadges]
})

// ── Lancers spéciaux en temps réel ─────────────────────────────────────────
watch(() => allVolleys[meIndex].value.length, async (newLen, oldLen) => {
  if (newLen <= oldLen) return
  const v = allVolleys[meIndex].value[newLen - 1]
  if (v.bust) return
  const isTotal = v.darts.length === 1 && v.darts[0].type === 'volley'
  const special = await badgeStore.checkSpecialThrow(isTotal ? [] : v.darts, isTotal ? v.score : null)
  if (special.length) newBadges.value = [...newBadges.value, ...special]
})

// Teleported modals sit outside the view's DOM, so the color goes on <html>
onMounted(() => document.documentElement.style.setProperty('--game-color', 'var(--color-pro)'))
onUnmounted(() => document.documentElement.style.removeProperty('--game-color'))
</script>

<template>
  <GameLayout
    :title="headerTitle"
    tone="pro"
    style="--entry-height: min(480px, 58dvh); --entry-max-height: 62dvh"
    @exit="router.push({ name: 'pro-settings' })"
  >
    <template v-if="phase !== 'game-over'" #header-right>
      <GameHeaderButton icon="gear" label="Menu" @click="showMenu = true" />
    </template>

    <template #panel>
      <div class="pro__players">
        <X01PlayerSplitCard :players="playerCards" :active-index="currentPlayerIndex" />
        <p v-if="proTurn" class="pro__status">{{ match.pro.short }} joue…</p>
      </div>
    </template>

    <template #status>
      <GameStatusBar desktop-only :label="setsLabel">
        <span class="pro__turn">
          Tour {{ turnNumber }} · au tour de <span class="pro__turn-name">{{ activePlayerName }}</span>
        </span>
      </GameStatusBar>
    </template>

    <GameInput
      :darts="currentVolleyDarts"
      value-key="label"
      :bust="isBust"
      :locked="isLocked"
      @dart="addDart"
      @miss="addMiss"
      @bust="bustVolley"
      @validate="confirmVolleyTotal"
      @undo="undo"
    />

    <template #modals>
      <BadgeUnlockOverlay :badges="newBadges" @done="newBadges = []" />
      <GameMenuModal :show="showMenu" @close="showMenu = false" @finish="finishGame" @quit="quitGame" />
      <X01DoublesModal
        :show="pendingDoublesPrompt"
        :start-remaining="doublesPromptStartRemaining"
        @confirm="confirmDoublesAttempted"
      />
      <X01CheckoutModal
        :show="!!pendingCheckout"
        :winner-name="activePlayerName"
        :default-darts="pendingCheckout?.defaultDarts ?? 3"
        :checkout-score="pendingCheckout?.checkoutScore ?? 0"
        @confirm="confirmCheckout"
      />

      <Transition name="slide-up">
        <X01MatchEnd
          v-if="phase === 'game-over'"
          class="pro__result"
          :match-stats="matchStats"
          :winner-index="resultWinnerIndex"
          :subtitle="resultSubtitle"
          @replay="router.push({ name: 'pro-settings' })"
          @home="router.push({ name: 'home' })"
        />
      </Transition>
    </template>
  </GameLayout>
</template>

<style lang="scss" scoped>
.pro {
  &__players {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    gap: $gap-xs;
    padding: 0 $padding-md $padding-sm;
  }

  &__status {
    flex-shrink: 0;
    @include title-sm;
    color: $white;
    text-align: center;
  }

  &__turn {
    @include text-md;
    display: flex;
    align-items: baseline;
    gap: $gap-xs;
    color: $muted;
    white-space: nowrap;
  }

  &__turn-name {
    @include title-xl;
    color: var(--game-color, var(--tone));
  }

  &__result {
    position: fixed;
    inset: 0;
    z-index: 90;
  }
}

@media (min-width: $bp-laptop) {
  .pro {
    &__players { padding: 0; gap: $gap-md; }
    &__status  { @include title-md; }
  }
}

.slide-up-enter-active { transition: transform 0.3s ease, opacity 0.3s; }
.slide-up-leave-active { transition: transform 0.25s ease, opacity 0.2s; }
.slide-up-enter-from,
.slide-up-leave-to     { transform: translateY(40px); opacity: 0; }
</style>
