<script setup>
import JdcDartChip from './JdcDartChip.vue'

defineProps({
  // [{ kind, label }]
  items: { type: Array, required: true },
})
</script>

<template>
  <div class="chip-legend">
    <span v-for="item in items" :key="item.kind" class="chip-legend__key">
      <JdcDartChip class="chip-legend__swatch" :kind="item.kind" />{{ item.label }}
    </span>
  </div>
</template>

<style lang="scss" scoped>
.chip-legend {
  display: flex;
  flex-wrap: wrap;
  gap: $gap-xs $gap-sm;
  @include text-xs;
  font-weight: 600;

  &__key {
    display: flex;
    align-items: center;
    gap: $gap-xxs;
  }

  &__swatch {
    width: 22px;
    height: 18px;
  }
}

@media (min-width: $bp-laptop) {
  .chip-legend {
    @include text-sm;

    &__swatch { width: 28px; height: 22px; }
  }
}
</style>
