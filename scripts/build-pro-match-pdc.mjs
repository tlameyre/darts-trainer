// One-off build step: turns the dart-by-dart timeline of a PDC match page into the
// pro's visit list per leg.
// Usage: node scripts/build-pro-match-pdc.mjs timeline.html
//
// Input: the "End of Leg" blocks copied from pdc.tv, each set introduced by "SET n :".
// Legs and visits come newest first. The pro is the left-hand player.
import { readFileSync } from 'node:fs'

const START = 501
const PRO = 0

function dartPoints(label) {
  if (label === 'BULL') return 50
  if (label[0] === 'T') return Number(label.slice(1)) * 3
  if (label[0] === 'D') return Number(label.slice(1)) * 2
  return Number(label)
}

function parseVisit(row) {
  const [left, rest] = row.split('gap-3 text-center"')
  const side = left.includes('<h3') ? 0 : 1
  const cell = side === 0 ? left : rest.split('gap-1 text-end"')[1]
  const score = Number(cell.match(/<h3[^>]*>(\d+)</)[1])
  const darts = [...cell.matchAll(/<p class="font-sans text-xs p px-1[^"]*">([^<]*)</g)].map(m => m[1])
  return { side, score, darts }
}

function parseLeg(html, where) {
  const rows = html.split(/<div[^>]*class="grid grid-cols-3 px-4[^"]*">/).slice(1)
  const visits = rows.map(parseVisit).reverse()
  const remaining = [START, START]

  visits.forEach((v, i) => {
    const total = v.darts.reduce((sum, d) => sum + dartPoints(d), 0)
    if (total !== v.score || v.darts.length > 3) throw new Error(`${where}: visit ${i + 1} does not add up`)
    if (i > 0 && v.side === visits[i - 1].side) throw new Error(`${where}: visit ${i + 1} is out of turn`)
    remaining[v.side] -= v.score
  })

  const winner = visits.at(-1).side
  if (remaining[winner] !== 0) throw new Error(`${where}: unfinished leg`)

  return {
    proStarts: visits[0].side === PRO,
    proWon: winner === PRO,
    visits: visits.filter(v => v.side === PRO).map(v => v.darts.join(' ')),
  }
}

const parts = readFileSync(process.argv[2], 'utf8').split(/SET\s*(\d+)\s*:/)
const legs = []
for (let i = 1; i < parts.length; i += 2) {
  const set = Number(parts[i])
  const blocks = parts[i + 1].split(/End of Leg (\d+)/)
  for (let j = blocks.length - 2; j > 0; j -= 2) {
    legs.push({ set, ...parseLeg(blocks[j + 1], `set ${set} leg ${blocks[j]}`) })
  }
}

const visits = legs.flatMap(l => l.visits.map(v => v.split(' ')))
const darts = visits.flat()
const points = darts.reduce((sum, d) => sum + dartPoints(d), 0)
let attempts = 0
let highestCheckout = 0
for (const leg of legs) {
  let remaining = START
  for (const visit of leg.visits) {
    const before = remaining
    for (const d of visit.split(' ')) {
      if (remaining === 50 || (remaining <= 40 && remaining % 2 === 0)) attempts++
      remaining -= dartPoints(d)
    }
    if (remaining === 0) highestCheckout = Math.max(highestCheckout, before)
  }
}
const won = legs.filter(l => l.proWon).length

console.error([
  `${legs.length} legs, pro won ${won}`,
  `average ${(points / darts.length * 3).toFixed(2)}`,
  `180s ${visits.filter(v => v.join() === 'T20,T20,T20').length}`,
  `checkout ${(won / attempts * 100).toFixed(1)} %`,
  `highest ${highestCheckout}`,
].join(', '))

console.log(legs
  .map(l => `    { set: ${l.set}, proStarts: ${l.proStarts}, proWon: ${l.proWon}, visits: ${JSON.stringify(l.visits).replaceAll(',', ', ')} },`)
  .join('\n'))
