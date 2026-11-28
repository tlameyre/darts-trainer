<script setup>
import { ref, computed, watch, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from '../store/gameStore.js'
import { useDbStore } from '../store/dbStore.js'
import { useBadgeStore } from '../store/badgeStore.js'
import { useJdc } from '../composables/useJdc.js'
import { JDC_STEPS, JDC_TOTAL_DARTS } from '../data/jdc.js'
import BadgeUnlockOverlay from '../components/BadgeUnlockOverlay.vue'
import ConfirmModal from '../components/ConfirmModal.vue'
import GameLayout from '../components/game/GameLayout.vue'
import GameHeaderButton from '../components/game/GameHeaderButton.vue'
import GameStatusBar from '../components/game/GameStatusBar.vue'
import JdcHero from '../components/jdc/JdcHero.vue'
import JdcPill from '../components/jdc/JdcPill.vue'
import JdcThrowPad from '../components/jdc/JdcThrowPad.vue'
import JdcEndRecap from '../components/jdc/JdcEndRecap.vue'

const router     = useRouter()
const gameStore  = useGameStore()
const dbStore    = useDbStore()
const badgeStore = useBadgeStore()

if (!gameStore.gameSettings) router.replace({ name: 'jdc-settings' })

const {
  darts, gameOver, stepIndex, parts, totalScore, level, shanghais, doublesHit, doublesThrown, durationMs, summary,
  trackerAt, padDartsAt, recentBefore, recordDart, recordMiss, undoLast,
} = useJdc()

const newBadges = ref([])
// Part opened from the end recap: the header then leads back to the recap
const detailPart = ref(null)
const showQuit  = ref(false)

watch(gameOver, async (val) => {
  if (!val) return
  await dbStore.saveJdcSession({
    ...summary.value,
    durationS: Math.round(durationMs.value / 1000),
  })
  const stats = await dbStore.fetchProfileStats()
  newBadges.value = await badgeStore.checkSessionBadges(stats)
})

// A finished Shanghai volley stays on screen for a moment before the next number appears
const justCompleted = ref(false)
let _justCompletedTimer = null

watch(() => darts.value.length, (newLen, oldLen) => {
  clearTimeout(_justCompletedTimer)
  const last = darts.value[newLen - 1]
  const step = last && JDC_STEPS[last.step]
  const volleyDone = step?.kind === 'shanghai' && darts.value.filter(d => d.step === last.step).length === step.darts
  if (newLen > oldLen && volleyDone && newLen < JDC_TOTAL_DARTS) {
    justCompleted.value = true
    _justCompletedTimer = setTimeout(() => { justCompleted.value = false }, 700)
  } else {
    justCompleted.value = false
  }
})

onUnmounted(() => clearTimeout(_justCompletedTimer))

const shownIndex = computed(() => (justCompleted.value ? stepIndex.value - 1 : stepIndex.value))
const shownStep  = computed(() => JDC_STEPS[shownIndex.value])
const isShanghai = computed(() => shownStep.value.kind === 'shanghai')
const partScore  = computed(() => parts.value[shownStep.value.part - 1].score)

const target = computed(() => {
  const { kind, number } = shownStep.value
  if (kind === 'bull') return 'Bull'
  return kind === 'doubles' ? `D${number}` : String(number)
})

const progressName  = computed(() => (isShanghai.value ? 'Volée' : 'Fléchette'))
const progressValue = computed(() => `${shownStep.value.position}/${shownStep.value.count}`)
const badge = computed(() => (isShanghai.value ? `Shanghai ×${shanghais.value}` : `Doubles ${doublesHit.value}/${doublesThrown.value}`))

function leave() {
  router.push({ name: 'jdc-settings' })
}
</script>

<template>
  <GameLayout
    title="JDC Challenge"
    tone="lime"
    :over="gameOver"
    :over-title="detailPart ? `Partie ${detailPart} · détail` : 'Fin de partie'"
    :exit-icon="detailPart ? 'arrow-left' : 'exit'"
    style="--entry-height: 50dvh"
    @exit="detailPart ? (detailPart = null) : leave()"
  >
    <template #header-right>
      <GameHeaderButton icon="gear" label="Menu de la partie" @click="showQuit = true" />
    </template>

    <template #panel>
      <JdcHero
        :part="shownStep.part"
        :progress-name="progressName"
        :progress-value="progressValue"
        :badge="badge"
        :target="target"
        :tracker="trackerAt(shownIndex)"
        :rounds="recentBefore(stepIndex)"
        :score="totalScore"
        :part-score="partScore"
        :level="level"
      />
    </template>

    <template #status>
      <GameStatusBar desktop-only :label="`Partie ${shownStep.part} / 3`">
        <JdcPill :name="progressName" :value="progressValue" />
      </GameStatusBar>
    </template>

    <JdcThrowPad
      :step="shownStep"
      :darts="padDartsAt(shownIndex)"
      :locked="justCompleted"
      @dart="recordDart"
      @miss="recordMiss"
      @undo="undoLast"
    />

    <template #over>
      <JdcEndRecap
        v-model:part="detailPart"
        :summary="summary"
        @restart="leave"
        @home="router.push({ name: 'home' })"
      />
    </template>

    <template #modals>
      <ConfirmModal
        :show="showQuit"
        title="Quitter la partie ?"
        message="Les trois parties doivent être terminées pour compter : la partie en cours ne sera pas sauvegardée."
        confirm-label="Quitter"
        @close="showQuit = false"
        @confirm="leave"
      />

      <BadgeUnlockOverlay :badges="newBadges" @done="newBadges = []" />
    </template>
  </GameLayout>
</template>
