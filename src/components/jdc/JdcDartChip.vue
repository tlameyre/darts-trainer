<script setup>
// Colored box for a dart or a target: triple / bull in the mode color, double filled ink,
// single outlined ink, miss dashed. Size and content come from the parent.
defineProps({
  kind: { type: String, required: true, validator: (v) => ['triple', 'double', 'single', 'bull', 'miss'].includes(v) },
})
</script>

<template>
  <span class="dart-chip" :class="`dart-chip--${kind}`"><slot /></span>
</template>

<style lang="scss" scoped>
.dart-chip {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  border-radius: $radius-sm;

  &--triple,
  &--bull {
    background: $mode-jdc;
    color: $white;
  }

  &--double {
    background: $black;
    color: $white;
  }

  &--single {
    border: $border-md solid $black;
    color: $text-color;
  }

  &--miss {
    border: $border-md dashed $border-color;
    color: $muted;
  }
}
</style>
