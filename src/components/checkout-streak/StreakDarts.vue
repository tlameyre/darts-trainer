<script setup>
import { computed } from 'vue'
import AppIcon from '../AppIcon.vue'

const props = defineProps({
  left: { type: Number, required: true },
  total: { type: Number, required: true },
})

// Darts of a visit sit together: one group of three per visit
const groups = computed(() => Array.from({ length: Math.ceil(props.total / 3) }, (_, g) =>
  [0, 1, 2].map(k => g * 3 + k >= props.total - props.left),
))
</script>

<template>
  <div class="streak-darts" role="img" :aria-label="`${left} fléchettes restantes sur ${total}`">
    <span v-for="(group, g) in groups" :key="g" class="streak-darts__group">
      <AppIcon
        v-for="(available, k) in group"
        :key="k"
        class="streak-darts__dart"
        :class="{ 'streak-darts__dart--thrown': !available }"
        name="dart"
      />
    </span>
  </div>
</template>

<style lang="scss" scoped>
.streak-darts {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: $gap-xs $gap-sm;

  &__group {
    display: flex;
    gap: $gap-xxs;
  }

  &__dart {
    width: 24px;
    height: 24px;
    transition: opacity 0.2s;

    &--thrown { opacity: 0.35; }
  }
}

@media (min-width: $bp-laptop) {
  .streak-darts {
    justify-content: flex-start;
    gap: $gap-sm $gap-md;

    &__dart {
      width: 44px;
      height: 44px;
    }
  }
}
</style>
