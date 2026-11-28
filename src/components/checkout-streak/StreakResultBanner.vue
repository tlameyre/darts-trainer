<script setup>
import { computed } from 'vue'
import AppIcon from '../AppIcon.vue'

const props = defineProps({
  // { success, points, previousStreak, dartsUsed } — verdict of the checkout that just ended
  result: { type: Object, required: true },
})

const title = computed(() => (props.result.success ? 'Checkout réussi' : 'Raté'))
const detail = computed(() => {
  const { success, previousStreak, dartsUsed } = props.result
  if (success) return `Série de ${previousStreak + 1}`
  const used = `${dartsUsed} fléchette${dartsUsed > 1 ? 's' : ''} utilisée${dartsUsed > 1 ? 's' : ''}`
  return previousStreak ? `${used} · série de ${previousStreak} perdue` : used
})
</script>

<template>
  <div class="streak-banner" :class="result.success ? 'streak-banner--ok' : 'streak-banner--ko'" role="status">
    <span class="streak-banner__icon">
      <AppIcon :name="result.success ? 'check' : 'close'" :width="18" :height="18" />
    </span>
    <span class="streak-banner__text">
      <span class="streak-banner__title">{{ title }}</span>
      <span class="streak-banner__detail">{{ detail }}</span>
    </span>
    <span class="streak-banner__points">{{ result.points ? `+${result.points} pts` : '0 pt' }}</span>
  </div>
</template>

<style lang="scss" scoped>
.streak-banner {
  display: flex;
  align-items: center;
  gap: $gap-sm;
  min-height: 44px;
  padding: $padding-xs $padding-sm;
  border-radius: $radius-sm;
  color: $white;

  &--ok { background: $accent; }
  &--ko { background: $error; }

  &__icon {
    width: 32px;
    height: 32px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: $radius-sm;
    background: $tint-20;
  }

  &__text {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: $gap-xxs;
  }

  &__title {
    @include title-lg;
    line-height: 1;
  }

  &__detail { @include text-xs; opacity: 0.9; }

  &__points {
    @include title-xxl;
    margin-left: auto;
    line-height: 1;
    white-space: nowrap;
  }
}

@media (min-width: $bp-laptop) {
  .streak-banner {
    padding: $padding-sm $padding-lg;

    &__title { @include title-xxl; }
    &__detail { @include text-sm; }
    &__points { @include title-xxxl; }
  }
}
</style>
