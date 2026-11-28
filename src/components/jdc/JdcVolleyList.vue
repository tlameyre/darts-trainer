<script setup>
import { computed } from 'vue'
import JdcDartChip from './JdcDartChip.vue'

const props = defineProps({
  // [{ number, darts: ['T10', null, 'S10'], points, shanghai }]
  steps: { type: Array, required: true },
})

const KINDS = { S: 'single', D: 'double', T: 'triple' }

const bestPoints = computed(() => Math.max(0, ...props.steps.map((s) => s.points)))

const rows = computed(() => props.steps.map((s) => ({
  number: s.number,
  darts: s.darts.map((code) => ({ code, kind: code ? KINDS[code[0]] : 'miss' })),
  points: s.points,
  hits: s.darts.filter(Boolean).length,
  shanghai: s.shanghai,
  best: bestPoints.value > 0 && s.points === bestPoints.value,
})))
</script>

<template>
  <ul class="volleys">
    <li v-for="row in rows" :key="row.number" class="volleys__row">
      <span class="volleys__number" :class="{ 'volleys__number--best': row.best || row.shanghai }">{{ row.number }}</span>
      <div class="volleys__darts">
        <JdcDartChip v-for="(dart, i) in row.darts" :key="i" class="volleys__dart" :kind="dart.kind">{{ dart.code ?? '—' }}</JdcDartChip>
      </div>
      <div class="volleys__result">
        <span class="volleys__points" :class="{ 'volleys__points--best': row.best }">{{ row.points }}</span>
        <span v-if="row.shanghai" class="volleys__sub volleys__sub--shanghai">Shanghai +100</span>
        <span v-else class="volleys__sub">{{ row.hits }}/3</span>
      </div>
    </li>
  </ul>
</template>

<style lang="scss" scoped>
.volleys {
  display: flex;
  flex-direction: column;

  &__row {
    display: grid;
    grid-template-columns: 40px auto minmax(0, 1fr);
    align-items: center;
    gap: $gap-sm;
    padding: $padding-xs 0;
    border-bottom: $border-sm solid $border-color;
  }

  &__number {
    @include title-xl;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 40px;
    border-radius: $radius-sm;
    background: $black;
    color: $white;

    &--best { background: $mode-jdc; }
  }

  &__darts {
    display: flex;
    gap: $gap-xxs;
  }

  &__dart {
    @include title-sm;
    width: 52px;
    height: 32px;
  }

  &__result {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
  }

  &__points {
    @include title-xxl;
    line-height: 1;

    &--best { color: $mode-jdc; }
  }

  &__sub {
    @include text-xs;
    color: $muted;

    &--shanghai {
      font-weight: 600;
      color: $mode-jdc;
    }
  }
}

@media (min-width: $bp-laptop) {
  .volleys {
    &__row { grid-template-columns: 48px auto minmax(0, 1fr); gap: $gap-md; }
    &__number { @include title-xxl; height: 48px; }
    &__dart { @include title-md; width: 64px; height: 40px; }
    &__points { @include title-xxxl; }
    &__sub { @include text-sm; }
  }
}
</style>
