<script setup>
import { JDC_PARTS, JDC_STEPS } from '../../data/jdc.js'

const dartsOf = (partId) => JDC_STEPS.filter((s) => s.part === partId).reduce((sum, s) => sum + s.darts, 0)
</script>

<template>
  <ul class="parts">
    <li v-for="part in JDC_PARTS" :key="part.id" class="parts__row">
      <span class="parts__chip">{{ part.id }}</span>
      <div class="parts__body">
        <span class="parts__name">{{ part.title }}</span>
        <span class="parts__detail">{{ part.detail }}</span>
      </div>
      <span class="parts__darts">{{ dartsOf(part.id) }} fl.</span>
    </li>
  </ul>
</template>

<style lang="scss" scoped>
.parts {
  display: flex;
  flex-direction: column;
  gap: $gap-xs;

  &__row {
    display: grid;
    grid-template-columns: 40px 1fr auto;
    align-items: center;
    gap: $gap-sm;
    padding: $padding-xs $padding-sm $padding-xs $padding-xs;
    border-radius: $radius-sm;
    background: $surface;
  }

  &__chip {
    @include title-xl;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 40px;
    border-radius: $radius-sm;
    background: $mode-jdc;
    color: $white;
  }

  &__body {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  &__name {
    @include title-md;
    line-height: 1.1;
  }

  &__detail {
    @include text-xs;
    color: $muted;
  }

  &__darts {
    @include title-sm;
    color: $muted;
  }
}

@media (min-width: $bp-laptop) {
  .parts {
    &__row { grid-template-columns: 48px 1fr auto; padding: $padding-sm $padding-md $padding-sm $padding-sm; }
    &__chip { height: 48px; }
    &__name { @include title-xl; }
    &__detail { @include text-sm; }
  }
}
</style>
