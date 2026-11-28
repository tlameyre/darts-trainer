<script setup>
import { computed } from 'vue'
import GameRecap from '../game/GameRecap.vue'
import AppIcon from '../AppIcon.vue'
import DartPill from '../checkout/DartPill.vue'

const props = defineProps({
  sessionStats: { type: Object, required: true }, // { attempts, successes, bestStreak, points }
  results: { type: Array, default: () => [] }, // { score, success, darts, dartsUsed, points }
  record: { type: Number, default: null }, // omitted for a saved session
  // Read-only view of a saved session: no replay / home buttons
  hideActions: { type: Boolean, default: false },
})

const emit = defineEmits(['restart', 'home'])

const successRate = computed(() => {
  const { attempts, successes } = props.sessionStats
  return attempts ? Math.round((successes / attempts) * 100) : 0
})

const dartsPerSuccess = computed(() => {
  const wins = props.results.filter(r => r.success)
  if (!wins.length) return '–'
  return (wins.reduce((sum, r) => sum + r.dartsUsed, 0) / wins.length).toFixed(1).replace('.', ',')
})

const stats = computed(() => [
  { label: 'Checkouts réussis', value: `${props.sessionStats.successes}/${props.sessionStats.attempts}` },
  { label: 'Taux de réussite', value: `${successRate.value} %` },
  { label: 'Fléchettes / réussite', value: dartsPerSuccess.value },
])
</script>

<template>
  <GameRecap
    tone="wine"
    title="Meilleure série"
    :percent="sessionStats.bestStreak"
    unit=""
    :badge-value="sessionStats.points"
    badge-label="points"
    :stats="stats"
    :stats-columns="3"
    list-title="Récap par checkout"
    :list-count="`${results.length} checkout${results.length > 1 ? 's' : ''}`"
    :hide-actions="hideActions"
    @primary="emit('restart')"
    @home="emit('home')"
  >
    <template #legend>
      <p v-if="record !== null" class="streak-recap__record">Ton record de série <span class="streak-recap__record-value">{{ record }}</span></p>
      <div v-if="results.length" class="streak-recap__legend">
        <span class="streak-recap__legend-key"><span class="streak-recap__swatch streak-recap__swatch--ok" />Réussi</span>
        <span class="streak-recap__legend-key"><span class="streak-recap__swatch streak-recap__swatch--ko" />Raté</span>
      </div>
    </template>

    <li
      v-for="(r, i) in results"
      :key="i"
      class="streak-recap__row"
      :class="r.success ? 'streak-recap__row--ok' : 'streak-recap__row--ko'"
    >
      <span class="streak-recap__icon">
        <AppIcon :name="r.success ? 'check' : 'close'" :width="18" :height="18" />
      </span>
      <span class="streak-recap__body">
        <span class="streak-recap__head">
          <span class="streak-recap__number">N°{{ i + 1 }}</span>
          <span class="streak-recap__score">{{ r.score }}</span>
          <span class="streak-recap__darts-used">{{ r.dartsUsed }} fl.</span>
        </span>
        <span class="streak-recap__darts">
          <template v-for="(d, j) in r.darts" :key="j">
            <span v-if="d.type === 'miss'" class="streak-recap__miss" aria-label="Manqué">
              <AppIcon name="close" :width="12" :height="12" />
            </span>
            <DartPill v-else :dart="d" size="sm" :tone="r.success ? 'neutral' : 'light'" />
          </template>
        </span>
      </span>
      <span class="streak-recap__points">{{ r.points ? `+${r.points}` : 0 }}</span>
    </li>
  </GameRecap>
</template>

<style lang="scss" scoped>
.streak-recap {
  &__record {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    margin: 0;
    padding: $padding-sm;
    border-radius: $radius-sm;
    background: $white;
    @include text-xs;
    font-weight: 600;
    letter-spacing: $tracking-lg;
    text-transform: uppercase;
    color: $muted;
  }

  &__record-value {
    @include title-xxl;
    letter-spacing: 0;
    color: $text-color;
  }

  &__legend {
    display: flex;
    gap: $gap-sm;
    @include text-xs;
    font-weight: 600;
    color: $muted;
  }

  &__legend-key {
    display: flex;
    align-items: center;
    gap: $gap-xxs;
  }

  &__swatch {
    width: 10px;
    height: 10px;
    border-radius: $radius-xs;

    &--ok { background: $accent; }
    &--ko { background: $error; }
  }

  &__row {
    display: flex;
    align-items: center;
    gap: $gap-sm;
    padding: $padding-xs $padding-sm;
    border-radius: $radius-sm;
    background: $surface;
  }

  &__icon {
    width: 36px;
    height: 36px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: $radius-sm;
    color: $white;
  }

  &__row--ok &__icon { background: $accent; }
  &__row--ko &__icon { background: $error; }

  &__body {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: $gap-xxs;
  }

  &__head {
    display: flex;
    align-items: baseline;
    gap: $gap-xs;
  }

  &__number {
    @include title-sm;
    color: $muted;
  }

  &__score {
    @include title-xl;
    line-height: 1;
  }

  &__darts-used {
    @include text-xxs;
    font-weight: 600;
    letter-spacing: $tracking-lg;
    text-transform: uppercase;
    color: $muted;
  }

  &__darts {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: $gap-xxs;
  }

  // A missed dart is only a cross, a hit shows its zone
  &__miss {
    display: flex;
    align-items: center;
    padding: 2px $padding-xs;
    border-radius: $radius-sm;
    background: $white;
    color: $muted;
  }

  &__points {
    @include title-xl;
    font-variant-numeric: tabular-nums;
  }

  &__row--ok &__points { color: $accent; }
  &__row--ko &__points { color: $muted; }
}

@media (min-width: $bp-laptop) {
  .streak-recap {
    &__record { @include text-sm; }
    &__record-value { @include title-xxxl; }
    &__legend { gap: $gap-md; @include text-sm; }
    &__number { @include title-md; }
    &__score { @include title-xxl; }
    &__darts-used { @include text-xs; }
    &__points { @include title-xxl; }
  }
}
</style>
