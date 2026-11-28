<script setup>
import { computed } from 'vue'
import GameRecap from '../game/GameRecap.vue'
import AppTabs from '../AppTabs.vue'
import AppButton from '../AppButton.vue'
import SectionTitle from '../SectionTitle.vue'
import JdcChipLegend from './JdcChipLegend.vue'
import JdcVolleyList from './JdcVolleyList.vue'
import JdcDoublesGrid from './JdcDoublesGrid.vue'
import { jdcPartFigures } from '../../data/jdc.js'

const props = defineProps({
  // Parts of the end summary, each with its `steps`
  parts: { type: Array, required: true },
})

const partId = defineModel({ type: Number, required: true })

defineEmits(['back'])

const part = computed(() => props.parts.find((p) => p.id === partId.value))
const isShanghai = computed(() => part.value.id !== 2)

const tabs = computed(() => props.parts.map((p) => ({ id: String(p.id), label: `Partie ${p.id}`, color: 'var(--recap-color)' })))
const tabId = computed({
  get: () => String(partId.value),
  set: (id) => { partId.value = Number(id) },
})

const SHANGHAI_LEGEND = [
  { kind: 'triple', label: 'Triple' },
  { kind: 'double', label: 'Double' },
  { kind: 'single', label: 'Simple' },
  { kind: 'miss', label: 'Ratée' },
]
const DOUBLES_LEGEND = [
  { kind: 'double', label: 'Double · +50' },
  { kind: 'bull', label: 'Bull final · +100' },
  { kind: 'miss', label: 'Raté' },
]

const percent = (hits, total) => `${total ? Math.round((hits / total) * 100) : 0} %`
const plural = (word, n) => (n > 1 ? `${word}s` : word)
const joinOrDash = (labels) => labels.join(' · ') || '—'

// "D12 · D14 ×2": each label once, in throw order, with its count
function groupCodes(codes) {
  const counts = codes.reduce((map, code) => map.set(code, (map.get(code) ?? 0) + 1), new Map())
  return joinOrDash([...counts].map(([code, n]) => (n > 1 ? `${code} ×${n}` : code)))
}

function shanghaiTiles(p) {
  const codes = p.steps.flatMap((s) => s.darts.filter(Boolean))
  const triples = codes.filter((c) => c[0] === 'T')
  const doubles = codes.filter((c) => c[0] === 'D')
  const shanghaiSteps = p.steps.filter((s) => s.shanghai)
  const best = p.steps.reduce((a, b) => (b.points > a.points ? b : a))
  const triplesTile = { value: triples.length, label: plural('Triple', triples.length), detail: groupCodes(triples) }
  return [
    { value: percent(p.hits, p.darts), label: 'Sur la cible', detail: `${p.hits} / ${p.darts} fléchettes` },
    shanghaiSteps.length
      ? {
          value: shanghaiSteps.length,
          label: plural('Shanghai', shanghaiSteps.length),
          detail: `sur le ${shanghaiSteps.map((s) => s.number).join(', ')} · +100`,
        }
      : triplesTile,
    shanghaiSteps.length ? triplesTile : { value: doubles.length, label: plural('Double', doubles.length), detail: groupCodes(doubles) },
    {
      value: best.points,
      label: 'Meilleure volée',
      detail: !best.points ? '—' : best.shanghai ? `${best.points - 100} + bonus 100` : `sur le ${best.number}`,
    },
  ]
}

const targetLabel = (s) => (s.number === null ? 'Bull' : `D${s.number}`)

function doublesTiles(p) {
  const hits = p.steps.filter((s) => s.hit)
  const inRange = (from, to) => hits.filter((s) => s.number !== null && s.number >= from && s.number <= to)
  const low = inRange(1, 10)
  const high = inRange(11, 20)

  // Longest run of consecutive targets hit, bull included
  let best = []
  let run = []
  p.steps.forEach((s) => {
    run = s.hit ? [...run, s] : []
    if (run.length > best.length) best = run
  })
  const streakDetail = best.length > 1 ? `${targetLabel(best[0])} → ${targetLabel(best.at(-1))}` : joinOrDash(best.map(targetLabel))

  return [
    { value: percent(hits.length, p.darts), label: 'Réussite', detail: `${hits.length} / ${p.darts} fléchettes` },
    { value: `${low.length}/10`, label: 'Doubles 1 à 10', detail: joinOrDash(low.map(targetLabel)) },
    { value: `${high.length}/10`, label: 'Doubles 11 à 20', detail: joinOrDash(high.map(targetLabel)) },
    { value: best.length, label: 'Meilleure série', detail: streakDetail },
  ]
}

const tiles = computed(() => (isShanghai.value ? shanghaiTiles(part.value) : doublesTiles(part.value)))
</script>

<template>
  <GameRecap
    tone="lime"
    :title="part.title"
    :percent="part.score"
    unit="pts"
    :stats="jdcPartFigures(part)"
    :stats-columns="3"
    hide-actions
  >
    <template #details>
      <AppTabs v-model="tabId" class="part-detail__tabs" variant="leg" :tabs="tabs" />

      <div class="part-detail__body">
        <section class="part-detail__section">
          <SectionTitle title="Stats de la partie" ruled />
          <div class="part-detail__tiles">
            <div v-for="tile in tiles" :key="tile.label" class="part-detail__tile">
              <span class="part-detail__tile-value">{{ tile.value }}</span>
              <span class="part-detail__tile-label">{{ tile.label }}</span>
              <span class="part-detail__tile-detail">{{ tile.detail }}</span>
            </div>
          </div>
        </section>

        <section class="part-detail__section">
          <SectionTitle
            :title="isShanghai ? 'Volées' : 'Cibles'"
            :count="isShanghai ? `${part.steps.length} numéros` : `${part.darts} fléchettes`"
            ruled
          />
          <JdcChipLegend :items="isShanghai ? SHANGHAI_LEGEND : DOUBLES_LEGEND" />
          <JdcVolleyList v-if="isShanghai" :steps="part.steps" />
          <JdcDoublesGrid v-else :steps="part.steps" />
        </section>
      </div>

      <div class="part-detail__actions">
        <AppButton size="md" variant="secondary" @click="$emit('back')">Retour au récapitulatif</AppButton>
      </div>
    </template>
  </GameRecap>
</template>

<style lang="scss" scoped>
.part-detail {
  &__tabs {
    flex-shrink: 0;
    margin: (-$padding-md) (-$padding-md) 0;
  }

  &__body {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: $gap-md;
    padding-top: $padding-xs;
  }

  &__section {
    display: flex;
    flex-direction: column;
    gap: $gap-xs;
  }

  &__tiles {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: $gap-xs;
  }

  &__tile {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: $padding-sm;
    border-radius: $radius-sm;
    background: $surface;
  }

  &__tile-value {
    @include title-xxl;
    line-height: 1;
  }

  &__tile-label {
    @include text-xs;
    font-weight: 600;
    letter-spacing: $tracking-lg;
    text-transform: uppercase;
    color: $muted;
  }

  &__tile-detail {
    @include text-xs;
    color: $muted;
  }

  &__actions {
    padding-top: $padding-xs;
  }
}

@media (min-width: $bp-laptop) {
  .part-detail {
    &__tabs { margin: (-$padding-xxl) (-$padding-xxl) 0; padding: 0 $padding-lg; }
    &__body { gap: $gap-xl; }
    &__section { gap: $gap-sm; }
    &__tiles { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: $gap-sm; }
    &__tile { padding: $padding-md $padding-lg; }
    &__tile-value { @include title-xxxl; }
    &__tile-detail { @include text-sm; }
  }
}
</style>
