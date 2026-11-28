<script setup>
import { computed } from 'vue'
import DartPad from '../game/DartPad.vue'
import { JDC_DOUBLE_POINTS, JDC_BULL_POINTS, JDC_OUTER_BULL_POINTS } from '../../data/jdc.js'

const props = defineProps({
  step: { type: Object, required: true }, // current step of the routine
  darts: { type: Array, required: true }, // darts shown in the slots (max 3)
  locked: Boolean,
})

const emit = defineEmits(['dart', 'miss', 'undo'])

const points = (n) => `${n} pt${n > 1 ? 's' : ''}`

// A Shanghai volley offers single / double / triple of its number, the doubles part one button per dart
const rows = computed(() => {
  const { kind, number } = props.step
  if (kind === 'bull') {
    return [{
      key: 'bull',
      buttons: [
        { label: '25', sub: `Demi · ${points(JDC_OUTER_BULL_POINTS)}`, dart: { type: 'bull', sector: null, pts: 25, label: 'Outer' } },
        { label: '50', sub: `Bull · ${points(JDC_BULL_POINTS)}`, dart: { type: 'bull', sector: null, pts: 50, label: 'Bull' } },
      ],
    }]
  }
  if (kind === 'doubles') {
    return [{
      key: `D${number}`,
      buttons: [{ label: `D${number}`, sub: `Double · ${points(JDC_DOUBLE_POINTS)}`, dart: { type: 'double', sector: number, pts: number * 2, label: `D${number}` } }],
    }]
  }
  return [{
    key: number,
    buttons: [
      { label: `S${number}`, sub: 'Simple', dart: { type: 'single', sector: number, pts: number, label: `S${number}` } },
      { label: `D${number}`, sub: 'Double', dart: { type: 'double', sector: number, pts: number * 2, label: `D${number}` } },
      { label: `T${number}`, sub: 'Triple', dart: { type: 'triple', sector: number, pts: number * 3, label: `T${number}` } },
    ],
  }]
})
</script>

<template>
  <DartPad
    scored
    shortcuts
    :darts="darts"
    :rows="rows"
    :locked="locked"
    @dart="emit('dart', $event)"
    @miss="emit('miss')"
    @undo="emit('undo')"
  />
</template>
