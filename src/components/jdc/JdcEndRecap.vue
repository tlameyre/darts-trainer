<script setup>
import { computed } from 'vue'
import GameRecap from '../game/GameRecap.vue'
import JdcLevelDot from './JdcLevelDot.vue'
import { JDC_LEVELS, JDC_PART_MAX, jdcNextLevel } from '../../data/jdc.js'

const props = defineProps({
  // { totalScore, levelId, parts, shanghais, doublesHit, doublesThrown, targetHits, totalDarts }
  summary: { type: Object, required: true },
  hideActions: { type: Boolean, default: false },
})

defineEmits(['restart', 'home'])

const level = computed(() => JDC_LEVELS.find((l) => l.id === props.summary.levelId))
const nextLevel = computed(() => jdcNextLevel(props.summary.totalScore))
const toNext = computed(() => (nextLevel.value ? nextLevel.value.min - props.summary.totalScore : 0))
const nextRatio = computed(() => (nextLevel.value ? props.summary.totalScore / nextLevel.value.min : 1))

// Parts compared by the share of their maximum score
const shares = computed(() => props.summary.parts.map((p) => ({ id: p.id, share: p.score / JDC_PART_MAX[p.id] })))
const bestPart = computed(() => shares.value.reduce((a, b) => (b.share > a.share ? b : a)).id)
const weakestPart = computed(() => shares.value.reduce((a, b) => (b.share < a.share ? b : a)).id)

const totals = computed(() => {
  const s = props.summary
  return [
    { label: 'Shanghais', value: s.shanghais },
    { label: 'Doubles', value: `${s.doublesHit}/${s.doublesThrown}` },
    { label: 'Sur la cible', value: `${s.totalDarts ? Math.round((s.targetHits / s.totalDarts) * 100) : 0} %` },
    { label: 'Fléchettes', value: s.totalDarts },
    { label: 'Meilleure', value: `Partie ${bestPart.value}` },
    { label: 'À travailler', value: `Partie ${weakestPart.value}` },
  ]
})

const rows = computed(() => props.summary.parts.map((p) => ({
  id: p.id,
  name: p.title,
  score: p.score,
  stats: p.id === 2
    ? [
        { label: 'Fléchettes', value: p.darts },
        { label: 'Doubles', value: `${p.doublesHit}/${p.doublesThrown}` },
        { label: 'Bull', value: p.bullHit ? 'Touché' : 'Raté' },
      ]
    : [
        { label: 'Fléchettes', value: p.darts },
        { label: 'Touchées', value: p.hits },
        { label: 'Shanghais', value: p.shanghais },
      ],
})))
</script>

<template>
  <GameRecap
    tone="amber"
    :percent="summary.totalScore"
    unit="pts"
    :stats="totals"
    :stats-columns="3"
    list-title="Récap par partie"
    :list-count="`${rows.length} parties`"
    primary-label="Recommencer"
    :hide-actions="hideActions"
    @primary="$emit('restart')"
    @home="$emit('home')"
  >
    <template #hero-extra>
      <div class="jdc-recap__level">
        <span class="jdc-recap__level-name"><JdcLevelDot :color="level.color" />{{ level.label }}</span>
        <span class="jdc-recap__level-caption">Niveau</span>
      </div>

      <div v-if="nextLevel" class="jdc-recap__next">
        <span class="jdc-recap__next-text">
          <JdcLevelDot :color="nextLevel.color" light />
          Niveau {{ nextLevel.label }} à {{ nextLevel.min }} pts · encore {{ toNext }} pts
        </span>
        <div class="jdc-recap__bar">
          <div class="jdc-recap__bar-fill" :style="{ width: `${nextRatio * 100}%` }" />
        </div>
      </div>
    </template>

    <li v-for="row in rows" :key="row.id" class="jdc-recap__row">
      <div class="jdc-recap__row-main">
        <span class="jdc-recap__chip">{{ row.id }}</span>
        <span class="jdc-recap__name">{{ row.name }}</span>
        <span class="jdc-recap__score">{{ row.score }}</span>
      </div>
      <div class="jdc-recap__row-stats">
        <div v-for="s in row.stats" :key="s.label" class="jdc-recap__row-stat">
          <span class="jdc-recap__row-value">{{ s.value }}</span>
          <span class="jdc-recap__row-label">{{ s.label }}</span>
        </div>
      </div>
    </li>
  </GameRecap>
</template>

<style lang="scss" scoped>
.jdc-recap {
  &__level {
    align-self: flex-start;
    display: flex;
    align-items: center;
    gap: $gap-sm;
    padding: $padding-xs $padding-sm;
    border-radius: $radius-sm;
    background: $white;
    color: $text-color;
  }

  &__level-name {
    @include title-xxl;
    display: flex;
    align-items: center;
    gap: $gap-xs;
    line-height: 1;
  }

  &__level-caption {
    @include text-xs;
    letter-spacing: $tracking-sm;
    text-transform: uppercase;
    color: $muted;
  }

  &__next {
    display: flex;
    flex-direction: column;
    gap: $gap-xs;
  }

  &__next-text {
    @include text-xs;
    display: flex;
    align-items: center;
    gap: $gap-xs;
  }

  &__bar {
    height: 8px;
    background: rgba($white, 0.3);
  }

  &__bar-fill {
    height: 100%;
    background: $white;
  }

  &__row {
    display: flex;
    flex-direction: column;
    gap: $gap-xs;
    padding: $padding-xs $padding-sm;
    border-radius: $radius-sm;
    background: $surface;
  }

  &__row-main {
    display: flex;
    align-items: center;
    gap: $gap-sm;
  }

  &__chip {
    @include title-xl;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    flex-shrink: 0;
    border-radius: $radius-sm;
    background: $mode-jdc;
    color: $white;
  }

  &__name {
    @include title-md;
    flex: 1;
    min-width: 0;
  }

  &__score {
    @include title-xxl;
    color: $mode-jdc;
  }

  &__row-stats {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    text-align: center;
  }

  &__row-value {
    @include title-md;
    display: block;
    line-height: 1.1;
  }

  &__row-label {
    @include text-xxs;
    color: $muted;
  }
}

@media (min-width: $bp-laptop) {
  .jdc-recap {
    &__level { gap: $gap-md; padding: $padding-xs $padding-md; }
    &__level-name { @include title-xxxl; --dot-size: #{$padding-xl}; }
    &__level-caption { @include text-sm; }
    &__next-text { @include text-md; }
    &__bar { height: 10px; }

    &__row { padding: $padding-sm $padding-md; gap: $gap-sm; }
    &__chip { width: 48px; height: 48px; }
    &__name { @include title-xl; }
    &__row-value { @include title-lg; }
    &__row-label { @include text-xs; }
  }
}
</style>
