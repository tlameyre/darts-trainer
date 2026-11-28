/**
 * JDC Challenge — Junior Darts Corporation assessment routine.
 * Part 1: Shanghai 10 → 15, part 2: doubles 1 → 20 + bull, part 3: Shanghai 15 → 20.
 * Every value of the scoring lives here so the rules can be tuned in one place.
 */

export const JDC_SHANGHAI_BONUS = 100
export const JDC_DOUBLE_POINTS = 50
export const JDC_BULL_POINTS = 100
// The official rules don't say whether the outer bull scores: it is worth nothing here
export const JDC_OUTER_BULL_POINTS = 0

const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i)

export const JDC_PARTS = [
  { id: 1, kind: 'shanghai', title: 'Shanghai 10 → 15', detail: '6 volées de 3 fléchettes', numbers: range(10, 15) },
  { id: 2, kind: 'doubles', title: 'Doubles 1 → 20 + bull', detail: '1 fléchette par double', numbers: range(1, 20) },
  { id: 3, kind: 'shanghai', title: 'Shanghai 15 → 20', detail: '6 volées de 3 fléchettes', numbers: range(15, 20) },
]

// One step = one target: a volley of 3 darts on a number, or a single dart on a double / the bull
export const JDC_STEPS = JDC_PARTS.flatMap((part) => {
  if (part.kind === 'shanghai') {
    return part.numbers.map((number, i) => ({ part: part.id, kind: 'shanghai', number, position: i + 1, count: part.numbers.length, darts: 3 }))
  }
  const doubles = part.numbers.map((number, i) => ({ part: part.id, kind: 'doubles', number, position: i + 1, count: part.numbers.length + 1, darts: 1 }))
  return [...doubles, { part: part.id, kind: 'bull', number: null, position: part.numbers.length + 1, count: part.numbers.length + 1, darts: 1 }]
})

export const JDC_STEP_STARTS = JDC_STEPS.reduce((starts, step, i) => [...starts, i === 0 ? 0 : starts[i - 1] + JDC_STEPS[i - 1].darts], [])
export const JDC_TOTAL_DARTS = JDC_STEPS.reduce((sum, step) => sum + step.darts, 0)

export const JDC_LEVELS = [
  { id: 'white', label: 'Blanc', min: 0, color: '#FBF9F3' },
  { id: 'violet', label: 'Violet', min: 150, color: '#7C3AED' },
  { id: 'yellow', label: 'Jaune', min: 300, color: '#EAB308' },
  { id: 'green', label: 'Vert', min: 450, color: '#047857' },
  { id: 'blue', label: 'Bleu', min: 600, color: '#1D4ED8' },
  { id: 'red', label: 'Rouge', min: 700, color: '#C8001F' },
  { id: 'black', label: 'Noir', min: 850, color: '#14110F' },
].map((level, i, levels) => ({
  ...level,
  range: levels[i + 1] ? `${level.min}–${levels[i + 1].min - 1}` : `${level.min}+`,
}))

export const jdcLevel = (score) => [...JDC_LEVELS].reverse().find((level) => score >= level.min)
export const jdcNextLevel = (score) => JDC_LEVELS.find((level) => level.min > score) ?? null

const isRingHit = (dart, number) => ['single', 'double', 'triple'].includes(dart.type) && dart.sector === number

// A dart only scores on the target of its step; `hit` tells whether it touched that target
export function scoreDart(step, dart) {
  if (dart.type === 'miss') return { hit: false, points: 0 }
  if (step.kind === 'shanghai') {
    const hit = isRingHit(dart, step.number)
    return { hit, points: hit ? dart.pts : 0 }
  }
  if (step.kind === 'doubles') {
    const hit = dart.type === 'double' && dart.sector === step.number
    return { hit, points: hit ? JDC_DOUBLE_POINTS : 0 }
  }
  if (dart.type === 'bull' && dart.pts === 50) return { hit: true, points: JDC_BULL_POINTS }
  return { hit: false, points: dart.type === 'bull' ? JDC_OUTER_BULL_POINTS : 0 }
}

// Single, double and triple of the step number in the same volley
export function shanghaiTypes(darts, number) {
  return {
    S: darts.some((d) => d.type === 'single' && d.sector === number),
    D: darts.some((d) => d.type === 'double' && d.sector === number),
    T: darts.some((d) => d.type === 'triple' && d.sector === number),
  }
}

export const isShanghai = (darts, number) => Object.values(shanghaiTypes(darts, number)).every(Boolean)

// Highest possible volley on a number: single + double + triple + bonus beats three triples
const maxShanghaiVolley = (number) => Math.max(number * 9, number * 6 + JDC_SHANGHAI_BONUS)

export const JDC_PART_MAX = Object.fromEntries(JDC_PARTS.map((part) => [
  part.id,
  part.kind === 'shanghai'
    ? part.numbers.reduce((sum, n) => sum + maxShanghaiVolley(n), 0)
    : part.numbers.length * JDC_DOUBLE_POINTS + JDC_BULL_POINTS,
]))

// The three figures shown for a part, in the end recap row and the part detail hero
export const jdcPartFigures = (part) => (part.id === 2
  ? [
      { label: 'Fléchettes', value: part.darts },
      { label: 'Doubles', value: `${part.doublesHit}/${part.doublesThrown}` },
      { label: 'Bull', value: part.bullHit ? 'Touché' : 'Raté' },
    ]
  : [
      { label: 'Fléchettes', value: part.darts },
      { label: 'Touchées', value: part.hits },
      { label: 'Shanghais', value: part.shanghais },
    ])
