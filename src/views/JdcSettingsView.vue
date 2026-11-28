<script setup>
import { useRouter } from 'vue-router'
import AppButton from '../components/AppButton.vue'
import AppIcon from '../components/AppIcon.vue'
import SettingsLayout from '../components/settings/SettingsLayout.vue'
import SettingsSection from '../components/settings/SettingsSection.vue'
import JdcPartsList from '../components/jdc/JdcPartsList.vue'
import JdcLevelGrid from '../components/jdc/JdcLevelGrid.vue'
import { useGameStore } from '../store/gameStore.js'
import { JDC_SHANGHAI_BONUS, JDC_TOTAL_DARTS } from '../data/jdc.js'

const router    = useRouter()
const gameStore = useGameStore()

const PRINCIPLE = {
  text: `Trois parties pour mesurer ton niveau de score : deux Shanghai et un tour de doubles. Ton total te place dans un niveau de couleur, du blanc au noir. Shanghai : un simple, un double et un triple du numéro visé dans la même volée, c'est +${JDC_SHANGHAI_BONUS} points.`,
  chips: ['Shanghai 10-15', 'Doubles', 'Shanghai 15-20'],
}

const RECAP = ['3 parties', `${JDC_TOTAL_DARTS} fléchettes`]

function startGame() {
  gameStore.gameSettings = { mode: 'jdc' }
  router.push({ name: 'jdc-game' })
}
</script>

<template>
  <SettingsLayout title="JDC Challenge" tone="amber" scroll :principle="PRINCIPLE" :recap="RECAP">
    <SettingsSection label="Les 3 parties" :hint="`${JDC_TOTAL_DARTS} fléchettes`">
      <JdcPartsList />
    </SettingsSection>

    <SettingsSection label="Niveaux" hint="Selon ton total">
      <JdcLevelGrid />
    </SettingsSection>

    <p class="settings__note">
      <AppIcon name="info" :width="18" :height="18" />
      Les {{ JDC_TOTAL_DARTS }} fléchettes s'enchaînent sans pause. Un simple, un double et un triple du numéro visé dans la même volée rapportent {{ JDC_SHANGHAI_BONUS }} points de bonus.
    </p>

    <template #start>
      <AppButton size="cta" tone="amber" @click="startGame">Commencer</AppButton>
    </template>
  </SettingsLayout>
</template>

<style lang="scss" scoped>
.settings__note {
  @include text-sm;
  display: flex;
  align-items: flex-start;
  gap: $gap-sm;
  padding: $padding-sm;
  border-radius: $radius-sm;
  background: $surface;
  line-height: 1.4;

  :deep(svg) { flex-shrink: 0; margin-top: 1px; }
}

@media (min-width: $bp-laptop) {
  .settings__note { @include text-md; }
}
</style>
