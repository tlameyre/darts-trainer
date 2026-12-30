// One-off build step: turns the per-set "remaining score after each visit" lists
// copied from a match page into the pro's visit list per leg.
// Usage: node scripts/build-pro-match.mjs raw.json > src/data/proMatches/<id>.json
//
// Input: array (one entry per set) of legs { score: "h-a" (set score after the leg),
//   starter: "H"|"A", p: "h:a,h:a,..." (remaining of both players after each visit) }.
// The pro is "H". Zero-point visits and the checkout visit are not listed by the
// source: they are rebuilt from turn order and from the winner's last remaining.
import { readFileSync } from 'node:fs'

const START = 501

function buildLeg(leg, prevScore) {
  const [h, a] = leg.score.split('-').map(Number)
  const proWon = h > prevScore[0]
  const proStarts = leg.starter === 'H'
  let turn = leg.starter
  let hr = START
  let ar = START
  const visits = []
  const push = (who, score) => {
    if (who === 'H') visits.push(score)
    turn = who === 'H' ? 'A' : 'H'
  }

  for (const pair of leg.p.split(',')) {
    const [nh, na] = pair.split(':').map(Number)
    const who = nh !== hr ? 'H' : 'A'
    if (who !== turn) push(turn, 0)
    if (who === 'H') {
      push('H', hr - nh)
      hr = nh
    } else {
      push('A', ar - na)
      ar = na
    }
  }

  const winner = proWon ? 'H' : 'A'
  if (turn !== winner) push(turn, 0)
  if (proWon) visits.push(hr)

  return { proStarts, proWon, visits, score: [h, a] }
}

const sets = JSON.parse(readFileSync(process.argv[2], 'utf8'))
const legs = []
sets.forEach((setLegs, setIndex) => {
  let prev = [0, 0]
  for (const leg of setLegs) {
    const built = buildLeg(leg, prev)
    prev = built.score
    legs.push({ set: setIndex + 1, proStarts: built.proStarts, proWon: built.proWon, visits: built.visits })
  }
})

const proTotal = legs.flatMap(l => l.visits)
const proPoints = legs.reduce((s, l) => s + l.visits.reduce((x, v) => x + v, 0), 0)
console.error(`${legs.length} legs, pro won ${legs.filter(l => l.proWon).length}, ${proTotal.length} visits, avg/visit ${(proPoints / proTotal.length).toFixed(1)}`)
console.log(JSON.stringify(legs))
