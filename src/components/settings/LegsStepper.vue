<script setup>
import { computed } from 'vue'
import AppIcon from '../AppIcon.vue'
import SettingsSection from './SettingsSection.vue'

const props = defineProps({
  modelValue: { type: Number, required: true },
  min: { type: Number, default: 1 },
  max: { type: Number, default: 9 },
  // Lead-in of the hint, e.g. "Premier à" → "Premier à 2 manches"
  phrase: { type: String, default: 'Premier à' },
  // Singular noun counted by the stepper, e.g. "set" → "Sets à gagner" / "2 sets"
  unit: { type: String, default: 'manche' },
})

const emit = defineEmits(['update:modelValue'])

const hint = computed(() => `${props.phrase} ${props.modelValue} ${props.unit}${props.modelValue > 1 ? 's' : ''}`)
const label = computed(() => `${props.unit[0].toUpperCase()}${props.unit.slice(1)}s à gagner`)
</script>

<template>
  <SettingsSection :label="label" :hint="hint">
    <div class="legs-stepper">
      <button
        class="legs-stepper__btn"
        aria-label="Moins"
        :disabled="modelValue <= min"
        @click="emit('update:modelValue', modelValue - 1)"
      ><AppIcon name="minus" :width="24" :height="24" /></button>
      <span class="legs-stepper__value">{{ modelValue }}</span>
      <button
        class="legs-stepper__btn"
        aria-label="Plus"
        :disabled="modelValue >= max"
        @click="emit('update:modelValue', modelValue + 1)"
      ><AppIcon name="plus" :width="24" :height="24" /></button>
    </div>
  </SettingsSection>
</template>

<style lang="scss" scoped>
.legs-stepper {
  display: grid;
  grid-template-columns: 56px 1fr 56px;
  gap: $gap-xs;

  &__btn {
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: $border-md solid $border-color;
    border-radius: $radius-sm;
    color: $text-color;

    &:not(:disabled):active {
      border-color: var(--tone);
      background: var(--tone);
      color: $white;
    }

    &:disabled { opacity: 0.4; }
  }

  &__value {
    @include title-xxxl;
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: $radius-sm;
    background: $surface;
    line-height: 1;
  }
}

@media (hover: hover) {
  .legs-stepper__btn:not(:disabled):hover {
    border-color: var(--tone);
    background: var(--tone);
    color: $white;
  }
}

@media (min-width: $bp-laptop) {
  .legs-stepper {
    grid-template-columns: 64px 1fr 64px;

    &__btn { height: 64px; }
    &__value { @include display-xs; height: 64px; }
  }
}
</style>
