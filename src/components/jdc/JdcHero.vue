<script setup>
import JdcPill from './JdcPill.vue'
import JdcLevelDot from './JdcLevelDot.vue'

defineProps({
  part: { type: Number, required: true },
  progressName: { type: String, required: true }, // "Volée" | "Fléchette"
  progressValue: { type: String, required: true }, // "3/6"
  badge: { type: String, required: true }, // "Shanghai ×0" | "Doubles 3/7"
  target: { type: String, required: true },
  tracker: { type: Object, default: null }, // { S, D, T } on a Shanghai volley
  rounds: { type: Array, default: () => [] }, // { key, label, points, shanghai } newest first
  score: { type: Number, required: true },
  partScore: { type: Number, required: true },
  level: { type: Object, required: true },
})

function roundTone(round) {
  if (round.shanghai) return 'shanghai'
  return round.points === 0 ? 'ko' : 'ok'
}
</script>

<template>
  <section class="jdc-hero">
    <div class="jdc-hero__status">
      <div class="jdc-hero__progress">
        <span class="jdc-hero__part">Partie {{ part }} / 3</span>
        <JdcPill :name="progressName" :value="progressValue" />
      </div>
      <span class="jdc-hero__badge">{{ badge }}</span>
    </div>

    <div class="jdc-hero__middle">
      <div class="jdc-hero__target">
        <span class="jdc-hero__caption">Cible</span>
        <span class="jdc-hero__zone">{{ target }}</span>
      </div>

      <div class="jdc-hero__side">
        <div v-if="tracker" class="jdc-hero__tracker">
          <span class="jdc-hero__caption">Shanghai</span>
          <div class="jdc-hero__tracker-boxes">
            <span
              v-for="(done, letter) in tracker"
              :key="letter"
              class="jdc-hero__tracker-box"
              :class="{ 'jdc-hero__tracker-box--done': done }"
            >
              {{ letter }}
            </span>
          </div>
        </div>

        <div v-if="rounds.length" class="jdc-hero__rounds">
          <span class="jdc-hero__caption">{{ tracker ? 'Dernières volées' : 'Dernières fléchettes' }}</span>
          <span
            v-for="round in rounds"
            :key="round.key"
            class="jdc-hero__round"
            :class="`jdc-hero__round--${roundTone(round)}`"
          >
            <span class="jdc-hero__round-label">{{ round.label }}</span>
            <span class="jdc-hero__round-points">{{ round.points }}</span>
          </span>
        </div>
      </div>
    </div>

    <div class="jdc-hero__stats">
      <div class="jdc-hero__stat">
        <span class="jdc-hero__stat-value">{{ score }}</span>
        <span class="jdc-hero__stat-label">Score</span>
      </div>
      <div class="jdc-hero__stat">
        <span class="jdc-hero__stat-value">{{ partScore }}</span>
        <span class="jdc-hero__stat-label">Partie {{ part }}</span>
      </div>
      <div class="jdc-hero__stat">
        <span class="jdc-hero__stat-value">
          <JdcLevelDot class="jdc-hero__dot" :color="level.color" light />
          {{ level.label }}
        </span>
        <span class="jdc-hero__stat-label">Niveau</span>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.jdc-hero {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: $gap-sm;
  padding: $padding-xs $padding-md $padding-md;
  color: $white;

  &__status {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: $gap-xs;
  }

  &__progress {
    display: flex;
    align-items: center;
    gap: $gap-xs;
  }

  &__part {
    @include title-md;
    white-space: nowrap;
  }

  &__badge {
    @include title-sm;
    padding: $padding-xs;
    border-radius: $radius-sm;
    background: rgba($black, 0.22);
    line-height: 1;
    white-space: nowrap;
  }

  &__middle {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: $gap-sm;
    flex: 1;
  }

  &__target {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  &__caption {
    @include text-xxs;
    text-transform: uppercase;
    letter-spacing: $tracking-lg;
    opacity: 0.85;
  }

  &__zone {
    @include display-xl;
    line-height: 0.85;
  }

  &__side {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: $gap-xs;
  }

  &__tracker,
  &__rounds {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: $gap-xxs;
  }

  &__tracker-boxes {
    display: flex;
    gap: $gap-xxs;
  }

  &__tracker-box {
    @include title-sm;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    box-sizing: border-box;
    border: $border-md solid rgba($white, 0.45);
    border-radius: $radius-sm;

    &--done {
      border-color: $white;
      background: $white;
      color: var(--tone);
    }
  }

  // Three rounds on mobile, the rest only fits on desktop
  &__round:nth-child(n + 5) { display: none; }

  &__round {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: $gap-xs;
    min-width: 96px;
    padding: $padding-xxs $padding-xs;
    border-radius: $radius-sm;
    background: $tint-16;

    // A volley or a double that scored nothing takes the "miss" style
    &--ko { background: $error; }

    // A Shanghai stands out: white on the mode color
    &--shanghai {
      background: $white;
      color: var(--tone);
    }
  }

  &__round-label { @include text-xs; }

  &__round--ok &__round-label,
  &__round--ko &__round-label { opacity: 0.8; }

  &__round-points {
    @include title-lg;
    line-height: 1;
  }

  &__stats {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    padding-top: $padding-xs;
    border-top: $border-md solid rgba($white, 0.3);
  }

  &__stat {
    display: flex;
    flex-direction: column;
  }

  &__stat-value {
    @include title-xxl;
    display: flex;
    align-items: center;
    gap: $gap-xs;
    line-height: 1;
  }

  &__stat-label {
    @include text-xs;
    opacity: 0.8;
  }
}

@media (min-width: $bp-laptop) {
  .jdc-hero {
    padding: 0;

    // The part and the progress move to the status bar on the right
    &__progress { display: none; }
    &__status { justify-content: flex-end; }
    &__badge { @include title-xxl; padding: $padding-xs $padding-md; }
    &__part { @include title-lg; }

    &__middle { align-items: flex-end; }
    &__caption { @include text-sm; }
    &__side { gap: $gap-md; padding-bottom: $padding-md; }
    &__tracker,
    &__rounds { gap: $gap-xs; }

    &__tracker-box {
      @include title-xl;
      width: 44px;
      height: 44px;
    }

    &__round:nth-child(n + 5) { display: flex; }

    &__round {
      gap: $gap-sm;
      min-width: 132px;
      padding: $padding-xs $padding-sm;
    }

    &__round-label { @include text-sm; }
    &__round-points { @include title-xl; }

    &__zone { @include display-xxl; }

    &__stats { padding-top: $padding-md; }
    &__stat-value { @include display-xs; }
    &__stat-label { @include text-md; }
    &__dot { --dot-size: #{$padding-xl}; }
  }
}
</style>
