<script setup>
import { ref, watch, nextTick, onMounted } from 'vue'

const props = defineProps({
  categories: { type: Array, required: true }, // { id, name, color, unlocked, badges }
  active:     { type: String, default: null },
})

defineEmits(['select'])

const list      = ref(null)
const fadeLeft  = ref(false)
const fadeRight = ref(false)

function updateFades() {
  const el = list.value
  if (!el) return
  fadeLeft.value  = el.scrollLeft > 4
  fadeRight.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 4
}

// Centre the active chip without scrolling the page (scrollIntoView would)
watch(() => props.active, async id => {
  await nextTick()
  const chip = list.value?.querySelector(`[data-id="${id}"]`)
  if (!chip) return
  list.value.scrollTo({ left: chip.offsetLeft - (list.value.clientWidth - chip.offsetWidth) / 2, behavior: 'smooth' })
})

onMounted(updateFades)
</script>

<template>
  <nav class="cat-bar" aria-label="Catégories de badges">
    <div ref="list" class="cat-bar__list" @scroll.passive="updateFades">
      <a
        v-for="cat in categories"
        :key="cat.id"
        :href="`#${cat.id}`"
        :data-id="cat.id"
        class="cat-bar__chip"
        :class="{ 'cat-bar__chip--active': cat.id === active }"
        :style="{ '--cat-color': cat.color }"
        @click.prevent="$emit('select', cat.id)"
      >
        <span class="cat-bar__dot" />
        {{ cat.name }}
        <span class="cat-bar__count">{{ cat.unlocked }}/{{ cat.badges.length }}</span>
      </a>
    </div>
    <span class="cat-bar__fade cat-bar__fade--left" :class="{ 'cat-bar__fade--on': fadeLeft }" />
    <span class="cat-bar__fade cat-bar__fade--right" :class="{ 'cat-bar__fade--on': fadeRight }" />
  </nav>
</template>

<style lang="scss" scoped>
.cat-bar {
  position: relative;
  background: $bg;
  border-bottom: $border-md solid $border-color;

  &__list {
    display: flex;
    gap: $gap-xs;
    padding: $padding-xs $padding-md;
    overflow-x: auto;
    scrollbar-width: none;

    &::-webkit-scrollbar { display: none; }
  }

  &__chip {
    @include title-sm;
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: $gap-xs;
    height: 36px;
    padding: 0 $padding-sm;
    border: $border-md solid $border-color;
    border-radius: $radius-pill;
    color: $text-color;
    text-decoration: none;
    white-space: nowrap;
    transition: background 0.15s, border-color 0.15s, color 0.15s;

    &--active {
      border-color: var(--cat-color);
      background: var(--cat-color);
      color: $white;

      .cat-bar__dot { display: none; }
    }
  }

  &__dot {
    width: 10px;
    height: 10px;
    border-radius: $radius-xs;
    background: var(--cat-color);
  }

  &__count {
    @include text-xs;
    display: none;
    opacity: 0.7;
  }

  &__fade {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 56px;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.15s;

    &--on { opacity: 1; }

    &--left  { left: 0;  background: linear-gradient(to right, $bg, rgba($bg, 0)); }
    &--right { right: 0; background: linear-gradient(to left, $bg, rgba($bg, 0)); }
  }
}

@media (min-width: $bp-laptop) {
  .cat-bar {
    &__list { padding: $padding-xs $padding-xxl; }
    &__chip { @include title-md; }
    &__count { display: inline; }
  }
}
</style>
