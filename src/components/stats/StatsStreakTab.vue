<script setup>
import { computed } from 'vue'
import { STATS_MODE_COLORS } from '../../data/statsModes.js'
import StatsHero from './StatsHero.vue'
import StatsHistory from './StatsHistory.vue'
import StatsHistoryCard from './StatsHistoryCard.vue'

const props = defineProps({
  sessions: { type: Array, default: () => [] },
})

const emit = defineEmits(['open-detail'])

const COLOR = STATS_MODE_COLORS.streak

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })
}

const summary = computed(() => {
  if (!props.sessions.length) return null
  const attempts = props.sessions.reduce((s, r) => s + r.attempts, 0)
  const successes = props.sessions.reduce((s, r) => s + r.successes, 0)
  return {
    sessions: props.sessions.length,
    rate: attempts > 0 ? Math.round((successes / attempts) * 100) : 0,
    bestStreak: Math.max(...props.sessions.map((r) => r.best_streak ?? 0)),
  }
})
</script>

<template>
  <StatsHero
    v-if="summary"
    label="Réussite" :value="summary.rate" unit="%"
    :badge-value="summary.sessions" badge-label="sessions"
    :metrics="[{ value: summary.bestStreak, label: 'Meilleure série' }]"
    :color="COLOR"
  />

  <StatsHistory :count="sessions.length" unit="dernières sessions"
    empty-text="Lance une partie de Checkout Streak pour voir tes stats ici.">
    <StatsHistoryCard
      v-for="s in sessions" :key="s.id"
      :title="`Série de ${s.best_streak}`" :date="formatDate(s.played_at)" :color="COLOR"
      :metrics="[
        { label: 'Réussis', value: `${s.successes}/${s.attempts}` },
        { label: 'Meilleure série', value: s.best_streak },
        { label: 'Points', value: s.points },
      ]"
      @click="emit('open-detail', s)"
    />
  </StatsHistory>
</template>
