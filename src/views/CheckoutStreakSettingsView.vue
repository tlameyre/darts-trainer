<script setup>
import { reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import OptionSelector from '../components/OptionSelector.vue'
import OptionTile from '../components/OptionTile.vue'
import AppButton from '../components/AppButton.vue'
import SettingsLayout from '../components/settings/SettingsLayout.vue'
import SettingsSection from '../components/settings/SettingsSection.vue'
import CheckoutBracketTiles from '../components/checkout/CheckoutBracketTiles.vue'
import { useGameStore } from '../store/gameStore.js'
import { CHECKOUT_BRACKETS } from '../composables/useCheckouts.js'

const router = useRouter()
const gameStore = useGameStore()

const settings = reactive({
  limit: 9,
  brackets: CHECKOUT_BRACKETS.slice(1, 4).map(b => b.label),
  order: 'random',
  count: Infinity,
  showRoute: true,
})

const limitOptions = [
  ...[3, 6, 9, 12, 15].map(n => ({ value: n, label: String(n) })),
  { value: Infinity, label: 'Sans limite', icon: 'infinity' },
]
const orderOptions = [
  { value: 'progression', label: 'Progression' },
  { value: 'random', label: 'Aléatoire' },
]
const countOptions = [
  { value: 10, label: '10' },
  { value: 25, label: '25' },
  { value: Infinity, label: 'Infini', icon: 'infinity' },
]

const PRINCIPLE = {
  text: 'Enchaîne un maximum de checkouts d\'affilée. Tu as une limite de fléchettes par score : réussis-le pour faire grimper ta série, rate-le et elle retombe à zéro. En progression, chaque réussite te fait monter d\'une tranche et chaque échec te fait descendre.',
  chips: ['Série', 'Limite de fléchettes', 'Points par tranche'],
}

const recap = computed(() => [
  Number.isFinite(settings.limit) ? `${settings.limit} fléchettes` : 'Sans limite',
  orderOptions.find(o => o.value === settings.order).label,
  `${settings.brackets.length} tranche${settings.brackets.length > 1 ? 's' : ''}`,
  Number.isFinite(settings.count) ? `${settings.count} checkouts` : 'Infini',
])

function startGame() {
  gameStore.gameSettings = {
    mode: 'checkout-streak',
    limit: settings.limit,
    brackets: CHECKOUT_BRACKETS.filter(b => settings.brackets.includes(b.label)).map(b => b.range),
    order: settings.order,
    count: settings.count,
    showRoute: settings.showRoute,
  }
  router.push({ name: 'streak-game' })
}
</script>

<template>
  <SettingsLayout title="Checkout Streak" tone="teal" :principle="PRINCIPLE" :recap="recap">
    <div class="settings__row">
      <OptionSelector v-model="settings.limit" class="settings__limit" label="Limite de fléchettes" :options="limitOptions" tone="teal" />
      <OptionSelector v-model="settings.count" class="settings__count" label="Nombre de checkouts" :options="countOptions" tone="teal" />
    </div>

    <CheckoutBracketTiles v-model="settings.brackets" class="settings__brackets-section" />

    <OptionSelector v-model="settings.order" class="settings__order" label="Ordre" :options="orderOptions" tone="teal" />

    <SettingsSection class="settings__options" label="Options">
      <OptionTile
        v-model="settings.showRoute"
        tone="teal"
        title="Afficher la route"
        description="La route conseillée s'affiche sous le score. Désactive-la pour t'entraîner à l'aveugle."
      >
        <template #preview>
          <span class="settings__demo">
            <span class="settings__demo-kicker">Ex. ·</span>
            <span class="settings__demo-score">81</span>→
            <span class="settings__demo-dart">T19</span>
            <span class="settings__demo-dart">D12</span>
            <span class="settings__demo-blank" />
          </span>
        </template>
      </OptionTile>
    </SettingsSection>

    <template #start>
      <AppButton size="cta" icon-end="arrow-right" tone="teal" @click="startGame">Commencer</AppButton>
    </template>
  </SettingsLayout>
</template>

<style lang="scss" scoped>
.settings {
  // On mobile the two selectors join the page flow so each keeps its own place in the order
  &__row { display: contents; }

  &__limit { order: 0; }
  &__brackets-section { order: 1; }
  &__order { order: 2; }
  &__count { order: 3; }
  &__options { order: 4; }

  &__demo {
    min-height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: $gap-xs;
    padding: 0 $padding-xs;
    @include text-xs;
  }

  &__demo-kicker {
    @include text-xxs;
    font-weight: 600;
    letter-spacing: $tracking-lg;
    text-transform: uppercase;
    opacity: 0.85;
  }

  &__demo-score { @include title-xl; }

  &__demo-dart {
    @include title-sm;
    padding: 2px $padding-xxs;
    border-radius: $radius-sm;
    background: $tint-20;
  }

  &__demo-blank {
    width: 28px;
    height: 20px;
    flex-shrink: 0;
    border: $border-md dashed currentColor;
    border-radius: $radius-sm;
    opacity: 0.6;
  }
}

@media (min-width: $bp-laptop) {
  .settings {
    &__demo { min-height: 48px; @include text-sm; }
    &__demo-score { @include title-xxl; }
    &__demo-dart { @include title-md; }

    &__row {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: $gap-xl;
      order: 0;
    }

    &__order { order: 1; }
    &__brackets-section { order: 2; }
    &__options { order: 3; }
  }
}
</style>
