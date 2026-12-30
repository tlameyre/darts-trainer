<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import AppButton from '../components/AppButton.vue'
import AppIcon from '../components/AppIcon.vue'
import SettingsLayout from '../components/settings/SettingsLayout.vue'
import SettingsSection from '../components/settings/SettingsSection.vue'
import LegsStepper from '../components/settings/LegsStepper.vue'
import { useGameStore } from '../store/gameStore.js'
import { PRO_MATCHES } from '../data/proMatches.js'

const router    = useRouter()
const gameStore = useGameStore()

const selectedId = ref(PRO_MATCHES[0].id)
const match      = computed(() => PRO_MATCHES.find(m => m.id === selectedId.value))
const setsToWin  = ref(match.value.setsToWin)

const isFullFormat = computed(() => setsToWin.value === match.value.setsToWin)

function select(id) {
  selectedId.value = id
  setsToWin.value  = match.value.setsToWin
}

const PRINCIPLE = {
  text: "Rejoue un vrai match de pro, manche par manche : il enchaîne exactement les volées qu'il a lancées ce jour-là. À toi de tenir le rythme. Le trophée se gagne en format complet.",
  chips: ['Vraies volées', 'Sets', 'Trophée'],
}

const recap = computed(() => [
  match.value.pro.short,
  `${setsToWin.value} set${setsToWin.value > 1 ? 's' : ''}`,
  `${match.value.legsPerSet} manches par set`,
  ...(isFullFormat.value ? ['Trophée'] : []),
])

function startGame() {
  gameStore.gameSettings = {
    mode:       'pro',
    matchId:    match.value.id,
    startScore: match.value.startScore,
    setsToWin:  setsToWin.value,
    fullFormat: isFullFormat.value,
  }
  router.push({ name: 'pro-game' })
}
</script>

<template>
  <SettingsLayout title="Bats un pro" tone="pro" :principle="PRINCIPLE" :recap="recap">
    <SettingsSection label="Match">
      <div class="pro-list">
        <button
          v-for="m in PRO_MATCHES"
          :key="m.id"
          class="pro-card"
          :class="{ 'pro-card--on': m.id === selectedId }"
          :aria-pressed="m.id === selectedId"
          @click="select(m.id)"
        >
          <span class="pro-card__icon"><AppIcon name="trophy" :width="28" :height="28" /></span>
          <span class="pro-card__body">
            <span class="pro-card__player">{{ m.pro.name }}</span>
            <span class="pro-card__title">{{ m.title }} · {{ m.event }}</span>
            <span class="pro-card__meta">
              Moy. {{ m.stats.average.toFixed(1).replace('.', ',') }} · {{ m.stats.oneEighties }} × 180 · checkout {{ m.stats.checkoutPct }} %
            </span>
          </span>
        </button>
      </div>
    </SettingsSection>

    <template #side>
      <LegsStepper v-model="setsToWin" unit="set" :min="1" :max="match.setsToWin" />
      <p class="pro-note">
        {{ isFullFormat
          ? 'Format complet : le trophée est en jeu.'
          : 'Format raccourci : pas de trophée.' }}
      </p>
    </template>

    <template #start>
      <AppButton size="cta" icon-end="arrow-right" tone="pro" @click="startGame">Commencer</AppButton>
    </template>
  </SettingsLayout>
</template>

<style lang="scss" scoped>
.pro-list {
  display: flex;
  flex-direction: column;
  gap: $gap-xs;
}

.pro-card {
  display: flex;
  align-items: center;
  gap: $gap-sm;
  padding: $padding-sm;
  border: $border-md solid $border-color;
  border-radius: $radius-sm;
  background: transparent;
  color: $text-color;
  text-align: left;

  &--on {
    border-color: var(--tone);
    background: $tint-16;
  }

  &__icon {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    border-radius: $radius-pill;
    background: var(--tone);
    color: $white;
  }

  &__body {
    display: flex;
    flex-direction: column;
    gap: $gap-xxs;
    min-width: 0;
  }

  &__player {
    @include title-lg;
  }

  &__title {
    @include text-sm;
  }

  &__meta {
    @include text-xs;
    color: $muted;
  }
}

.pro-note {
  @include text-sm;
  color: $muted;
}

@media (min-width: $bp-laptop) {
  .pro-card {
    &__player { @include title-xl; }
    &__title  { @include text-md; }
    &__meta   { @include text-sm; }
  }

  .pro-note { @include text-md; }
}
</style>
