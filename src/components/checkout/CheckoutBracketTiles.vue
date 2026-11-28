<script setup>
import SettingsSection from '../settings/SettingsSection.vue'
import AppIcon from '../AppIcon.vue'
import { CHECKOUT_BRACKETS } from '../../composables/useCheckouts.js'

// Labels of the selected brackets; at least one stays selected
const model = defineModel({ type: Array, required: true })

function toggle(label) {
  const i = model.value.indexOf(label)
  if (i < 0) model.value = [...model.value, label]
  else if (model.value.length > 1) model.value = model.value.filter(l => l !== label)
}
</script>

<template>
  <SettingsSection
    label="Tranches de checkout"
    :hint="`${model.length} sélectionnée${model.length > 1 ? 's' : ''}`"
  >
    <div class="brackets">
      <button
        v-for="b in CHECKOUT_BRACKETS"
        :key="b.label"
        class="brackets__tile"
        :class="{ 'brackets__tile--on': model.includes(b.label) }"
        :aria-pressed="model.includes(b.label)"
        @click="toggle(b.label)"
      >
        <AppIcon v-if="model.includes(b.label)" class="brackets__check" name="check" :width="14" :height="14" />
        <span class="brackets__label">{{ b.label }}</span>
        <span class="brackets__pts">{{ b.points }} pt{{ b.points > 1 ? 's' : '' }}</span>
      </button>
    </div>
  </SettingsSection>
</template>

<style lang="scss" scoped>
.brackets {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: $gap-xs;

  &__tile {
    position: relative;
    height: 56px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    border: $border-md solid $border-color;
    border-radius: $radius-sm;
    color: $text-color;

    // Last bracket alone on its row takes the full width
    &:last-child { grid-column: 1 / -1; }

    &--on {
      background: var(--tone);
      border-color: var(--tone);
      color: $white;
    }
  }

  &__check {
    position: absolute;
    top: $padding-xxs;
    right: $padding-xxs;
  }

  &__label {
    @include title-md;
    line-height: 1;
  }

  &__pts {
    @include text-xxs;
    opacity: 0.75;
  }
}

@media (hover: hover) {
  .brackets__tile:not(.brackets__tile--on):hover { border-color: $text-color; }
}

@media (min-width: $bp-laptop) {
  .brackets {
    &__tile { height: 64px; }
    &__label { @include title-xl; }
    &__pts { @include text-xs; }
  }
}
</style>
