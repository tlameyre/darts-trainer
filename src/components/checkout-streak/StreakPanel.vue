<script setup>
import { computed } from 'vue'
import AppIcon from '../AppIcon.vue'
import StreakDarts from './StreakDarts.vue'

const props = defineProps({
  remaining: { type: Number, required: true },
  target: { type: Number, required: true },
  points: { type: Number, required: true }, // worth of the checkout
  route: { type: Array, default: () => [] }, // recommended darts for the score left
  routeVisible: Boolean,
  dartsLeft: { type: Number, default: Infinity },
  dartsTotal: { type: Number, default: Infinity },
  streak: { type: Number, required: true },
  record: { type: Number, required: true },
})

defineEmits(['toggle-route'])

// Always three cells, like three darts
const routeCells = computed(() => Array.from({ length: 3 }, (_, i) => props.route[i]?.label ?? null))
</script>

<template>
  <div class="streak-panel">
    <span class="streak-panel__tag">Cible {{ target }} · {{ points }} pt{{ points > 1 ? 's' : '' }}</span>

    <div class="streak-panel__main">
      <div class="streak-panel__score">
        <span class="streak-panel__kicker">Reste à finir</span>
        <span class="streak-panel__value">{{ remaining }}</span>
      </div>

      <div class="streak-panel__route">
        <button
          class="streak-panel__kicker streak-panel__toggle"
          :class="{ 'streak-panel__toggle--masked': !routeVisible }"
          :aria-pressed="routeVisible"
          @click="$emit('toggle-route')"
        >
          <AppIcon :name="routeVisible ? 'eye-slash' : 'eye'" width="1.4em" height="1.4em" />
          {{ routeVisible ? 'Route conseillée' : 'Voir la route' }}
        </button>
        <div class="streak-panel__cells">
          <span
            v-for="(label, i) in routeCells"
            :key="i"
            class="streak-panel__cell"
            :class="{
              'streak-panel__cell--empty': routeVisible && !label,
              'streak-panel__cell--masked': !routeVisible,
            }"
          >{{ routeVisible ? label : '' }}</span>
        </div>
      </div>
    </div>

    <StreakDarts v-if="Number.isFinite(dartsTotal)" :left="dartsLeft" :total="dartsTotal" />

    <div class="streak-panel__stats">
      <div class="streak-panel__stat">
        <span class="streak-panel__stat-value">{{ streak }}</span>
        <span class="streak-panel__stat-label">Série en cours</span>
      </div>
      <div class="streak-panel__stat">
        <span class="streak-panel__stat-value">{{ record }}</span>
        <span class="streak-panel__stat-label">Record</span>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
// Mobile: the colored half sits under the header; desktop: the whole left half
.streak-panel {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: $gap-xs;
  padding: $padding-xs $padding-md $padding-md;

  &__tag {
    @include title-lg;
    align-self: flex-end;
    padding: $padding-xs;
    border-radius: $radius-sm;
    background: rgba($black, 0.22);
    line-height: 1;
    white-space: nowrap;
  }

  &__main {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: $gap-sm;
  }

  &__score,
  &__route {
    display: flex;
    flex-direction: column;
  }

  &__kicker {
    @include text-xs;
    font-weight: 600;
    letter-spacing: $tracking-lg;
    text-transform: uppercase;
    opacity: 0.9;
  }

  &__value {
    @include display-xl;
    line-height: 0.85;
    font-variant-numeric: tabular-nums;
  }

  &__route { align-items: flex-end; gap: $gap-xxs; padding-bottom: $padding-xs; }

  &__toggle {
    display: flex;
    align-items: center;
    gap: $gap-xxs;
    padding: 0;
    background: none;
    color: inherit;

    &--masked {
      padding: $padding-xxs $padding-xs;
      border-radius: $radius-sm;
      background: rgba($black, 0.22);
    }
  }

  &__cells {
    display: flex;
    flex-direction: column;
    gap: $gap-xxs;
  }

  &__cell {
    @include title-md;
    min-width: 72px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: $radius-sm;
    background: $white;
    color: var(--game-tone, var(--tone));
    line-height: 1;

    &--empty {
      background: transparent;
      border: $border-md solid rgba($white, 0.45);
    }

    &--masked {
      background: transparent;
      border: $border-md dashed rgba($white, 0.55);
    }
  }

  &__stats {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding-top: $padding-xs;
    border-top: $border-md solid rgba($white, 0.3);
  }

  &__stat { display: flex; flex-direction: column; }

  &__stat-value {
    @include title-xxl;
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }

  &__stat-label {
    @include text-xs;
    opacity: 0.85;
  }
}

@media (min-width: $bp-laptop) {
  .streak-panel {
    gap: $gap-md;
    padding: 0;

    &__tag { @include title-xxxl; padding: $padding-xs $padding-md; }

    &__kicker { @include text-sm; }
    &__value { @include display-xxl; line-height: 0.82; }

    &__route { gap: $gap-xs; padding-bottom: $padding-md; }

    &__cells { flex-direction: row; gap: $gap-xs; }

    &__cell {
      @include title-xxl;
      min-width: 76px;
      height: 56px;
    }

    &__stat-value { @include display-xs; }
    &__stat-label { @include text-md; }
  }
}
</style>
