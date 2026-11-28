<script setup>
import JdcLevelDot from './JdcLevelDot.vue'
import { JDC_LEVELS } from '../../data/jdc.js'
</script>

<template>
  <ul class="levels">
    <li v-for="level in JDC_LEVELS" :key="level.id" class="levels__tile">
      <span class="levels__name"><JdcLevelDot :color="level.color" />{{ level.label }}</span>
      <span class="levels__range">{{ level.range }} pts</span>
    </li>
  </ul>
</template>

<style lang="scss" scoped>
.levels {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: $gap-xs;

  &__tile {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: $gap-xxs;
    height: 56px;
    padding: $padding-xs $padding-sm;
    border-radius: $radius-sm;
    background: $surface;

    // A tile alone on its row takes the full width
    &:last-child:nth-child(3n + 1) { grid-column: 1 / -1; }
  }

  &__name {
    @include title-md;
    display: flex;
    align-items: center;
    gap: $gap-xs;
    line-height: 1;
  }

  &__range {
    @include text-xs;
    color: $muted;
  }
}

@media (min-width: $bp-laptop) {
  .levels {
    grid-template-columns: repeat(7, minmax(0, 1fr));

    &__tile {
      height: 72px;
      &:last-child:nth-child(3n + 1) { grid-column: auto; }
    }

    &__name { @include title-lg; }
  }
}
</style>
