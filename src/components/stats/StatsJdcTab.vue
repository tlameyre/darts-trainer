<script setup>
import { computed } from 'vue'
import { STATS_MODE_COLORS } from '../../data/statsModes.js'
import { JDC_LEVELS } from '../../data/jdc.js'
import StatsHero from './StatsHero.vue'
import StatsHistory from './StatsHistory.vue'
import StatsHistoryCard from './StatsHistoryCard.vue'

const props = defineProps({
  sessions: { type: Array, default: () => [] },
})

const emit = defineEmits(['open-detail'])

const COLOR = STATS_MODE_COLORS.jdc

const levelLabel = (id) => JDC_LEVELS.find((l) => l.id === id)?.label ?? id

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })
}

const summary = computed(() => {
  if (!props.sessions.length) return null
  const best = props.sessions.reduce((a, b) => (b.total_score > a.total_score ? b : a))
  return {
    sessions: props.sessions.length,
    best: best.total_score,
    bestLevel: levelLabel(best.level),
    shanghais: props.sessions.reduce((sum, r) => sum + r.shanghais, 0),
  }
})
</script>

<template>
  <StatsHero
    v-if="summary"
    label="Meilleur score" :value="summary.best" unit="pts"
    :badge-value="summary.sessions" badge-label="sessions"
    :metrics="[{ value: summary.bestLevel, label: 'Meilleur niveau' }, { value: summary.shanghais, label: 'Shanghais' }]"
    :color="COLOR"
  />

  <StatsHistory :count="sessions.length" unit="dernières parties"
    empty-text="Joue un JDC Challenge pour voir tes stats ici.">
    <StatsHistoryCard
      v-for="s in sessions" :key="s.id"
      title="JDC Challenge" :date="formatDate(s.played_at)" :color="COLOR"
      :metrics="[
        { label: 'Score', value: s.total_score },
        { label: 'Niveau', value: levelLabel(s.level) },
        { label: 'Shanghais', value: s.shanghais },
      ]"
      @click="emit('open-detail', s)"
    />
  </StatsHistory>
</template>
