<script setup>
defineProps({
  name: { type: String, required: true },
  value: { type: String, required: true },
})
</script>

<template>
  <span class="jdc-pill">{{ name }} <span class="jdc-pill__value">{{ value }}</span></span>
</template>

<style lang="scss" scoped>
.jdc-pill {
  @include title-md;
  display: flex;
  gap: $gap-xs;
  padding: $padding-xs $padding-sm;
  border-radius: $radius-sm;
  background: $black;
  color: $white;
  white-space: nowrap;

  &__value { color: color-mix(in srgb, var(--tone) 55%, white); }
}
</style>
