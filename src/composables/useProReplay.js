import { ref, computed } from 'vue'
import { getCheckout, isDoubleOut } from './useCheckouts.js'

// Share of darts at a treble (or the bull) that hit: calibrated so simulated legs match the real match averages
const TREBLE_HIT_RATE = 0.54


// Matches recorded as totals only do not tell the darts of a checkout: estimate from the finish
function estimateFinishDarts(score) {
  if (score === 50 || (score <= 40 && score % 2 === 0)) return 1
  return score <= 110 ? 2 : 3
}

function toVolley(score, isCheckout) {
  return {
    darts: [{ pts: score, type: 'volley', label: String(score), sector: null }],
    bust: false,
    score,
    ...(isCheckout ? { dartsToFinish: estimateFinishDarts(score) } : {}),
  }
}

function parseDart(token) {
  if (token === '0') return { type: 'miss', sector: null, pts: 0, label: 'Miss' }
  if (token === '25') return { type: 'bull', sector: null, pts: 25, label: 'Outer' }
  if (token === 'BULL') return { type: 'bull', sector: null, pts: 50, label: 'Bull' }
  const type   = token[0] === 'T' ? 'triple' : token[0] === 'D' ? 'double' : 'single'
  const sector = Number(type === 'single' ? token : token.slice(1))
  const factor = type === 'triple' ? 3 : type === 'double' ? 2 : 1
  return { type, sector, pts: sector * factor, label: token }
}

function missedTreble(sector) {
  if (sector !== 20) return String(sector)
  const roll = Math.random()
  if (roll < 0.7) return '20'
  return roll < 0.85 ? '5' : '1'
}

// A missed double lands either outside the board or in the single of the same number
function simulateDart(aim, checkoutRate) {
  if (aim.pts === 25) return '25'
  if (aim.type === 'single') return aim.label
  if (aim.type === 'bull') return Math.random() < TREBLE_HIT_RATE ? 'BULL' : '25'
  if (aim.type === 'triple') return Math.random() < TREBLE_HIT_RATE ? aim.label : missedTreble(aim.sector)
  if (Math.random() < checkoutRate) return aim.label
  return Math.random() < 0.5 ? '0' : String(aim.sector)
}

// Scores on T20, then follows the recommended routes, so the checkout rate applies per dart at a double
function simulateVisit(remaining, checkoutRate) {
  const tokens = []
  let left = remaining
  while (tokens.length < 3 && left > 1) {
    const lastDartOnBull = left === 50 && tokens.length === 2
    const aim = lastDartOnBull
      ? parseDart('BULL')
      : getCheckout(left)?.primary[0] ?? parseDart('T20')
    const token = simulateDart(aim, checkoutRate)
    tokens.push(token)
    left -= parseDart(token).pts
  }
  return tokens.join(' ')
}

// Recorded darts also give what the input prompts ask the human: darts used and darts at a double
function toDartVolley(visit, remaining) {
  const darts = visit.split(' ').map(parseDart)
  let left = remaining
  let atDouble = 0
  for (const dart of darts) {
    if (left === 50 || (left <= 40 && left % 2 === 0)) atDouble++
    left -= dart.pts
  }
  const score = remaining - left
  const bust = left < 0 || left === 1 || (left === 0 && !isDoubleOut(darts.at(-1)))
  if (left === 0 && !bust) return { darts, bust, score, dartsToFinish: darts.length, doublesThrown: atDouble }
  return { darts, bust, score, doublesAttempted: atDouble }
}

/**
 * Replays a real pro match leg by leg against the human, who takes the opponent's place.
 * Sets and legs follow the real format; the pro's visits come from the match data,
 * and are simulated for what was never played.
 *
 * @param {object} match      - entry of PRO_MATCHES
 * @param {number} setsToWin  - sets needed to win (the real match uses match.setsToWin)
 */
export function useProReplay(match, setsToWin) {
  const setNumber   = ref(1)
  const legInSet    = ref(1)
  const humanSets   = ref(0)
  const proSets     = ref(0)
  const humanLegs   = ref(0)
  const proLegs     = ref(0)
  const leg         = ref(null)
  const visitIndex  = ref(0)

  const otherSide = side => (side === 'pro' ? 'human' : 'pro')

  function setStarter(setNo) {
    return setNo % 2 === 1 ? match.firstSetStarter : otherSide(match.firstSetStarter)
  }

  // Starter alternates leg after leg inside a set, the set opener alternates set after set
  const legStarter = computed(() =>
    legInSet.value % 2 === 1 ? setStarter(setNumber.value) : otherSide(setStarter(setNumber.value)))

  // The real leg at this position when the starter matches, else an empty one: fully simulated
  function pickLeg() {
    const proStarts = legStarter.value === 'pro'
    const real      = match.legs.filter(l => l.set === setNumber.value)[legInSet.value - 1]
    return real?.proStarts === proStarts ? real : { visits: [] }
  }

  function beginLeg() {
    leg.value        = pickLeg()
    visitIndex.value = 0
    return legStarter.value
  }

  // Next volley of the pro, simulated once the recorded visits are exhausted
  function nextProVolley(remaining) {
    const planned = leg.value.visits[visitIndex.value++]
    if (typeof planned === 'string') return toDartVolley(planned, remaining)
    if (planned != null) return toVolley(planned, planned === remaining)

    return toDartVolley(simulateVisit(remaining, match.tournamentCheckoutPct / 100), remaining)
  }

  // Records the leg result and moves to the next leg / set. Returns who won the match, or null.
  function closeLeg(winner) {
    if (winner === 'human') humanLegs.value++
    else proLegs.value++

    const setWon = Math.max(humanLegs.value, proLegs.value) >= match.legsPerSet
    if (!setWon) {
      legInSet.value++
      return null
    }

    if (humanLegs.value > proLegs.value) humanSets.value++
    else proSets.value++
    humanLegs.value = 0
    proLegs.value   = 0

    if (humanSets.value >= setsToWin) return 'human'
    if (proSets.value >= setsToWin) return 'pro'

    setNumber.value++
    legInSet.value = 1
    return null
  }

  return {
    setNumber, legInSet, humanSets, proSets, humanLegs, proLegs,
    legStarter,
    beginLeg, nextProVolley, closeLeg,
  }
}
