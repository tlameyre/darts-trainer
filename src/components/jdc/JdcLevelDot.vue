<script setup>
defineProps({
  color: { type: String, required: true },
  // Outline for dots sitting on a colored panel
  light: Boolean,
})
</script>

<template>
  <span class="level-dot" :class="{ 'level-dot--light': light }" :style="{ '--dot': color }" aria-hidden="true" />
</template>

<style lang="scss" scoped>
// A parent can resize the dot with --dot-size
.level-dot {
  display: inline-block;
  flex-shrink: 0;
  width: var(--dot-size, #{$padding-md});
  height: var(--dot-size, #{$padding-md});
  box-sizing: border-box;
  border: $border-md solid $black;
  border-radius: $radius-pill;
  background: var(--dot);

  &--light { border-color: $white; }
}
</style>
