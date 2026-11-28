<script setup>
import JdcDartChip from './JdcDartChip.vue'

defineProps({
  // [{ number (null = bull), hit, points }]
  steps: { type: Array, required: true },
})

const kindOf = (step) => (!step.hit ? 'miss' : step.number === null ? 'bull' : 'double')
</script>

<template>
  <ul class="doubles-grid">
    <li v-for="step in steps" :key="step.number ?? 'bull'">
      <JdcDartChip class="doubles-grid__tile" :kind="kindOf(step)">
        <span class="doubles-grid__target" :class="{ 'doubles-grid__target--bull': step.number === null }">
          {{ step.number === null ? 'Bull' : `D${step.number}` }}
        </span>
        <span class="doubles-grid__points" :class="{ 'doubles-grid__points--hit': step.hit }">
          {{ step.hit ? `+${step.points}` : 'raté' }}
        </span>
      </JdcDartChip>
    </li>
  </ul>
</template>

<style lang="scss" scoped>
.doubles-grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: $gap-xs;
  list-style: none;

  &__tile {
    height: 48px;
    gap: 2px;
  }

  &__target {
    @include title-sm;
    line-height: 1;

    &--bull { @include title-xxs; }
  }

  &__points {
    @include text-xxs;

    &--hit {
      font-weight: 600;
      opacity: 0.85;
    }
  }
}

@media (min-width: $bp-laptop) {
  .doubles-grid {
    gap: $gap-sm;

    &__tile { height: 64px; }
    &__target { @include title-lg; }
    &__target--bull { @include title-md; }
    &__points { @include text-xs; }
  }
}
</style>
