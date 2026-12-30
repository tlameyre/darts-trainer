<script setup>
/**
 * Playground de développement — accessible uniquement via /dev en mode dev.
 * Permet d'afficher chaque composant conditionnel (overlays, modals, écrans)
 * avec des données factices, sans remplir les conditions réelles.
 */
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { BADGES } from '../data/badges.js'

import AppButton from '../components/AppButton.vue'
import IconButton from '../components/IconButton.vue'
import BadgeUnlockOverlay from '../components/BadgeUnlockOverlay.vue'
import BadgeDetailModal from '../components/badges/BadgeDetailModal.vue'
import GameMenuModal from '../components/game/GameMenuModal.vue'
import ChangeEmailModal from '../components/profile/ChangeEmailModal.vue'
import ChangePasswordModal from '../components/profile/ChangePasswordModal.vue'
import X01DoublesModal from '../components/x01/X01DoublesModal.vue'
import X01CheckoutModal from '../components/x01/X01CheckoutModal.vue'
import SvgDartboard from '../components/x01/SvgDartboard.vue'
import GameInput from '../components/game/GameInput.vue'
import X01CheckoutReview from '../components/x01/X01CheckoutReview.vue'
import X01MatchEnd from '../components/x01/X01MatchEnd.vue'
import { buildMatchStats } from '../composables/useX01MatchStats.js'
import { analyzeLegs, ALL_SEGMENTS } from '../composables/useCheckoutAnalysis.js'
import FriendsView from './FriendsView.vue'
import ProfileView from './ProfileView.vue'
import HomeView from './HomeView.vue'
import LobbyView from './LobbyView.vue'
import StatsWarmupDetailView from './StatsWarmupDetailView.vue'
import OnlineChallengeAlert from '../components/online/OnlineChallengeAlert.vue'
import StatsSessionDetail from '../components/stats/StatsSessionDetail.vue'
import TournamentView from './TournamentView.vue'
import TournamentJoinView from './TournamentJoinView.vue'
import OnlineMatchLobbyView from './OnlineMatchLobbyView.vue'
import OnlineSettingsView from './OnlineSettingsView.vue'
import { generateBracket, resolveMatches } from '../composables/useTournamentBracket.js'
import { generateLeagueSchedule, computeStandings } from '../composables/useChampionship.js'
import { useGameStore } from '../store/gameStore.js'
import CheckoutRecap from '../components/checkout/CheckoutRecap.vue'
import StreakRecap from '../components/checkout-streak/StreakRecap.vue'
import JdcEndRecap from '../components/jdc/JdcEndRecap.vue'
import { getCheckout } from '../composables/useCheckouts.js'

const router    = useRouter()
const gameStore = useGameStore()

// --- Preview LobbyView ---
const showLobbyPreview = ref(false)

// --- Preview HomeView (semaine, série, tournois, badges fictifs) ---
const showHomePreview = ref(false)
const daysAgo = (n) => new Date(Date.now() - n * 24 * 60 * 60 * 1000).toISOString()
const mockHomeActivity = [
  { mode: 'warmup', playedAt: daysAgo(0) }, { mode: 'checkout', playedAt: daysAgo(0) }, { mode: 'jdc', playedAt: daysAgo(0) },
  { mode: 'score-training', playedAt: daysAgo(1) }, { mode: 'x01', playedAt: daysAgo(2) },
  { mode: 'x01', playedAt: daysAgo(2) }, { mode: 'warmup', playedAt: daysAgo(3) },
]
const mockHomeBadges = BADGES.slice(0, 4).map((b, i) => ({ ...b, unlockedAt: daysAgo([1, 3, 8, 15][i]) }))
const mockHomeTournaments = [
  { id: 'mock-t1', name: 'Ligue du jeudi', format: 'championship', status: 'in_progress', player_count: 8, created_at: daysAgo(20) },
  { id: 'mock-t2', name: "Coupe d'hiver", format: 'bracket', status: 'in_progress', player_count: 6, created_at: daysAgo(6) },
]
const mockHomeSessions = {
  x01: [{ id: 'mock-x01', played_at: daysAgo(1), legs_played: 3, avg_volley: 48.6 }],
  warmup: [{ id: 'mock-warmup', played_at: daysAgo(1), zone: 'D16+T20', accuracy: 64, duration_s: 480 }],
  checkout: [{ id: 'mock-checkout', played_at: daysAgo(4), questions: 20, correct_count: 14 }],
  streak: [{ id: 'mock-streak', played_at: daysAgo(2), attempts: 18, successes: 12, best_streak: 7 }],
  jdc: [{ id: 'mock-jdc', played_at: daysAgo(2), total_score: 746, level: 'red' }],
}

// --- Preview FriendsView ---
const showFriendsPreview = ref(false)

// --- Preview ProfileView ---
const showProfilePreview = ref(false)

// --- Preview TournamentView (bracket avec byes + double élimination + pending) ---
const MOCK_HOSTS = [{ user_id: 'mock-me', role: 'creator' }]

function buildMockTournament({ playerCount, doubleElimination }) {
  const roster = Array.from({ length: playerCount }, (_, i) => ({ id: `p${i + 1}`, name: `Joueur ${i + 1}` }))
  const { seeded, matches } = generateBracket({ roster, seedingMethod: 'manual', doubleElimination })
  const seedToParticipantId = Object.fromEntries(seeded.map(p => [p.seed, `part-${p.seed}`]))
  const resolved = resolveMatches(matches, seedToParticipantId).map(m => ({
    id: m.key,
    round: m.round,
    bracket_type: m.bracketType,
    slot_in_round: m.slotInRound,
    player1_participant_id: m.player1ParticipantId,
    player2_participant_id: m.player2ParticipantId,
    winner_participant_id: m.winnerParticipantId,
    status: m.status,
    next_match_id: m.nextMatchKey,
    next_match_slot: m.nextMatchSlot,
    loser_next_match_id: m.loserNextMatchKey,
    loser_next_match_slot: m.loserNextMatchSlot,
    player1_legs: null,
    player2_legs: null,
    forfeited: false,
  }))
  // Shows every card state: first playable match won 2-1 (winner advanced), second one live
  const [played, live] = resolved.filter(m => m.status === 'ready')
  if (played) {
    Object.assign(played, { status: 'completed', winner_participant_id: played.player1_participant_id, player1_legs: 2, player2_legs: 1 })
    const next = resolved.find(m => m.id === played.next_match_id)
    if (next) {
      next[`player${played.next_match_slot}_participant_id`] = played.player1_participant_id
      if (next.player1_participant_id && next.player2_participant_id) next.status = 'ready'
    }
  }
  if (live) live.status = 'in_progress'
  return {
    tournament: {
      id: 'mock-tournament', name: `Mock ${playerCount} joueurs${doubleElimination ? ' — double élim' : ''}`,
      description: 'Tournoi de démonstration', join_code: 'T-DEV01',
      start_score: 501, legs_to_win: 2, status: 'in_progress', winner_participant_id: null,
    },
    hosts: MOCK_HOSTS,
    participants: seeded.map(p => ({ id: `part-${p.seed}`, seed: p.seed, player_data: { name: p.name } })),
    matches: resolved,
  }
}
function buildMockPendingTournament() {
  return {
    tournament: {
      id: 'mock-pending', name: 'Tournoi pas encore démarré',
      description: 'En attente de participants', join_code: 'T-DEV02',
      start_score: 501, legs_to_win: 2, status: 'pending', winner_participant_id: null,
    },
    hosts: MOCK_HOSTS,
    participants: [
      { id: 'part-1', seed: null, user_id: 'mock-me', player_data: { name: 'Toi' } },
      { id: 'part-2', seed: null, player_data: { name: 'Bob' } },
    ],
    matches: [],
  }
}
// Championnat : les journées <= playedRounds sont jouées (le plus petit seed gagne,
// 2-0 ou 2-1), un match de la journée suivante est en cours. Avec withPlayoffs,
// toute la ligue est jouée et le bracket du top playoffSize est généré.
function buildMockChampionship({ playerCount, doubleRoundRobin, playoffSize, playedRounds, withPlayoffs = false }) {
  const participants = Array.from({ length: playerCount }, (_, i) => ({
    id: `part-${i + 1}`, seed: i + 1, user_id: i === 0 ? 'mock-me' : `mock-u${i + 1}`, player_data: { name: i === 0 ? 'Toi' : `Joueur ${i + 1}` },
  }))
  const toRow = (m, seedToId) => ({
    id: m.key, round: m.round, bracket_type: m.bracketType, slot_in_round: m.slotInRound,
    player1_participant_id: seedToId[m.player1Seed] ?? null, player2_participant_id: seedToId[m.player2Seed] ?? null,
    winner_participant_id: null, status: m.status,
    next_match_id: m.nextMatchKey ?? null, next_match_slot: m.nextMatchSlot ?? null,
    player1_legs: null, player2_legs: null, forfeited: false,
  })
  const seedToId = Object.fromEntries(participants.map(p => [p.seed, p.id]))
  const matches  = generateLeagueSchedule({ participantCount: playerCount, doubleRoundRobin }).map(m => toRow(m, seedToId))

  const lastPlayed = withPlayoffs ? Infinity : playedRounds
  matches.forEach((m, i) => {
    if (m.round > lastPlayed) return
    const p1Wins = m.player1_participant_id < m.player2_participant_id
    Object.assign(m, {
      status: 'completed',
      winner_participant_id: p1Wins ? m.player1_participant_id : m.player2_participant_id,
      player1_legs: p1Wins ? 2 : i % 2,
      player2_legs: p1Wins ? i % 2 : 2,
    })
  })
  const live = matches.find(m => m.status === 'ready')
  if (live) live.status = 'in_progress'

  if (withPlayoffs) {
    const roster = computeStandings(matches, participants).slice(0, playoffSize).map(r => ({ ...r.participant.player_data, rowId: r.participant.id }))
    const { seeded, matches: bracket } = generateBracket({ roster, seedingMethod: 'manual', doubleElimination: false })
    const playoffSeedToId = Object.fromEntries(seeded.map(p => [p.seed, p.rowId]))
    matches.push(...bracket.map(m => toRow(m, playoffSeedToId)))
  }

  // Une session X01 fictive par joueur et par match de ligue joué (onglet Stats)
  const playerSessions = matches
    .filter(m => m.bracket_type === 'league' && m.status === 'completed')
    .flatMap((m, i) => [m.player1_participant_id, m.player2_participant_id].map((pid, side) => {
      const p   = participants.find(x => x.id === pid)
      const won = m.winner_participant_id === pid
      const avg = 35 + ((p.seed * 11 + i * 7 + side * 5) % 40)
      const own = {
        legsWon: won ? 2 : side ? m.player2_legs : m.player1_legs, average: avg, first9Average: avg + 4,
        checkoutHits: won ? 2 : 0, checkoutAttempts: (won ? 2 : 0) + ((i + side) % 4),
        highestFinish: won ? 40 + ((i * 13 + p.seed) % 90) : null, darts: 45, bestLeg: won ? 15 + ((i + p.seed) % 10) : null,
      }
      return {
        user_id: p.user_id, tournament_match_id: m.id, legs_played: 3,
        highest_volley: 60 + ((i * 17 + p.seed * 5) % 121),
        match_stats: { players: [{ name: p.player_data.name, isMe: true }], match: [own], legs: [] },
      }
    }))

  return {
    playerSessions,
    tournament: {
      id: 'mock-championship', name: `Championnat ${playerCount} joueurs${doubleRoundRobin ? ' — aller-retour' : ''}`,
      description: 'Championnat de démonstration', join_code: 'T-DEV03', format: 'championship',
      start_score: 501, legs_to_win: 2, status: 'in_progress', winner_participant_id: null,
      double_round_robin: doubleRoundRobin, playoff_size: playoffSize,
    },
    hosts: MOCK_HOSTS,
    participants,
    matches,
  }
}
const mockChampionshipOngoing  = buildMockChampionship({ playerCount: 9, doubleRoundRobin: true, playoffSize: 4, playedRounds: 5 })
const mockChampionshipPlayoffs = buildMockChampionship({ playerCount: 4, doubleRoundRobin: true, playoffSize: 2, withPlayoffs: true })
const showChampionshipOngoingPreview  = ref(false)
const showChampionshipPlayoffsPreview = ref(false)
const mockTournamentByes       = buildMockTournament({ playerCount: 5, doubleElimination: false })
const mockTournamentDoubleElim = buildMockTournament({ playerCount: 4, doubleElimination: true })
const mockTournamentPending    = buildMockPendingTournament()
const showTournamentByesPreview       = ref(false)
const showTournamentDoubleElimPreview = ref(false)
const showTournamentPendingPreview    = ref(false)
const showTournamentJoinPreview       = ref(false)
// --- Mock data OnlineMatchLobbyView ---
const mockOnlineMatch = (status, tournamentMatchId = null) => ({
  id: 'mock-online', status, host_id: 'me', guest_id: 'u1', tournament_match_id: tournamentMatchId,
  host:  { id: 'me', username: 'Théotime' },
  guest: { id: 'u1', username: 'luca92' },
  settings: { startScore: 501, legsToWin: 2, players: [{ id: 'u1', name: 'luca92' }, { id: 'me', name: 'Théotime' }] },
})
const challengePreview = ref(null) // 'online' | 'tournament'
const onlineLobbyPreview = ref(null) // { match, myId }
const showOnlineSettingsPreview = ref(false)

const mockJoinPreview = {
  name: 'Tournoi de démonstration', description: 'Preview de la page de rejoindre',
  host_name: 'Théotime', participant_count: 2, status: 'pending',
}

function openMockTournamentMatch() {
  gameStore.gameSettings = {
    mode: 'x01', startScore: 501, legsToWin: 1, aiProfile: null,
    players: [
      { id: 'mock-p1', name: 'Joueur 1', participantId: 'mock-part-1' },
      { id: 'mock-p2', name: 'Joueur 2', participantId: 'mock-part-2' },
    ],
    // id de tournoi/match factices : "Retour au bracket" pointera vers un tournoi
    // inexistant, ce qui est attendu ici — utile uniquement pour vérifier le bouton.
    tournamentContext: { tournamentId: 'mock-tournament', matchId: 'mock-match' },
  }
  router.push({ name: 'x01-game' })
}

function openMockProGame() {
  gameStore.gameSettings = {
    mode: 'pro', matchId: 'littler-van-veen-worlds-2026', startScore: 501, setsToWin: 1, fullFormat: false,
  }
  router.push({ name: 'pro-game' })
}

// --- Preview partie Tactics (données fictives) ---
const MOCK_TACTICS_PLAYERS = [
  { id: 'mock-me', name: 'Toi', isMe: true },
  { id: 'mock-p2', name: 'Bob', isFriend: true },
  { id: 'mock-p3', name: 'Clara', isFriend: true },
  { id: 'mock-p4', name: 'Dan', isFriend: true },
]
function openMockTacticsGame({ playerCount = 2 } = {}) {
  gameStore.gameSettings = {
    mode: 'tactics',
    legsToWin: 2,
    players: MOCK_TACTICS_PLAYERS.slice(0, playerCount),
  }
  router.push({ name: 'tactics-game' })
}

function openMockCheckoutGame(variant = 'review') {
  gameStore.gameSettings = {
    mode: 'checkout',
    variant,
    brackets: [[2, 40], [41, 60], [61, 80], [81, 90], [91, 100], [101, 130], [131, 170]],
    order: variant === 'quiz' ? 'random' : 'asc',
    count: 10,
  }
  router.push({ name: 'checkout-game' })
}

function openMockStreakGame(showRoute = true) {
  gameStore.gameSettings = {
    mode: 'checkout-streak',
    limit: 9,
    brackets: [[41, 60], [61, 80], [81, 90]],
    order: 'random',
    count: Infinity,
    showRoute,
  }
  router.push({ name: 'streak-game' })
}

// --- Preview StreakRecap (fin de session Checkout Streak, résultats fictifs) ---
const streakRecapPreview = ref(false)
const mockStreakDart = (type, sector, pts, label) => ({ type, sector, pts, label })
const mockStreakResults = [
  { score: 64, success: true, dartsUsed: 2, points: 3, darts: [mockStreakDart('triple', 16, 48, 'T16'), mockStreakDart('double', 8, 16, 'D8')] },
  { score: 81, success: true, dartsUsed: 2, points: 4, darts: [mockStreakDart('triple', 19, 57, 'T19'), mockStreakDart('double', 12, 24, 'D12')] },
  { score: 58, success: false, dartsUsed: 9, points: 0, darts: [mockStreakDart('single', 18, 18, '18'), mockStreakDart('single', 18, 18, '18'), mockStreakDart('miss', null, 0, 'Miss')] },
  { score: 72, success: true, dartsUsed: 6, points: 3, darts: [mockStreakDart('triple', 16, 48, 'T16'), mockStreakDart('double', 12, 24, 'D12')] },
]
const mockStreakStats = { attempts: 4, successes: 3, bestStreak: 2, points: 10 }

// --- Preview CheckoutRecap (fin de quiz / révision, résultats fictifs) ---
const checkoutRecapPreview = ref(null) // null | 'quiz' | 'review'
const MOCK_CHECKOUT_ANSWERS = [
  { score: 81, outcome: 'optimal' }, { score: 64, outcome: 'optimal' }, { score: 97, outcome: 'optimal' },
  { score: 81, outcome: 'valid', darts: [{ type: 'triple', sector: 15, pts: 45, label: 'T15' }, { type: 'double', sector: 18, pts: 36, label: 'D18' }] },
  { score: 58, outcome: 'missed', darts: [{ type: 'single', sector: 18, pts: 18, label: '18' }, { type: 'double', sector: 18, pts: 36, label: 'D18' }] },
  { score: 110, outcome: 'optimal' },
]
const mockCheckoutResults = MOCK_CHECKOUT_ANSWERS.map(({ score, outcome, darts }) => {
  const bracketPts = score > 100 ? 8 : score > 90 ? 5 : score > 80 ? 4 : score > 60 ? 3 : 2
  return {
    score,
    darts: darts ?? getCheckout(score).primary,
    correct: outcome !== 'missed',
    optimal: outcome === 'optimal',
    points: outcome === 'missed' ? 0 : bracketPts * (outcome === 'optimal' ? 2 : 1),
  }
})
const mockCheckoutStats = {
  questions: mockCheckoutResults.length,
  correct: mockCheckoutResults.filter(r => r.correct).length,
  optimal: mockCheckoutResults.filter(r => r.optimal).length,
  bestStreak: 4,
  points: mockCheckoutResults.reduce((s, r) => s + r.points, 0),
}

// --- Preview JDC Challenge (partie mockée au 1er numéro, récap fictif) ---
function openMockJdcGame() {
  gameStore.gameSettings = { mode: 'jdc' }
  router.push({ name: 'jdc-game' })
}

const showJdcRecapPreview = ref(false)
// Steps of the parts as in the end-of-game mockups (182 / 350 / 214)
const mockVolley = (number, darts, points, shanghai = false) => ({ number, darts, points, shanghai })
const MOCK_DOUBLES_HIT = [3, 8, 10, 12, 16, 17, 20]
const mockJdcSummary = {
  totalScore: 746,
  levelId: 'red',
  parts: [
    {
      id: 1, title: 'Shanghai 10 → 15', score: 182, darts: 18, hits: 8, shanghais: 0, doublesHit: 0, doublesThrown: 0, bullHit: false,
      steps: [
        mockVolley(10, [null, 'T10', 'S10'], 40),
        mockVolley(11, ['T11', null, null], 33),
        mockVolley(12, [null, null, 'D12'], 24),
        mockVolley(13, [null, null, null], 0),
        mockVolley(14, ['D14', 'S14', 'D14'], 70),
        mockVolley(15, [null, 'S15', null], 15),
      ],
    },
    {
      id: 2, title: 'Doubles 1 → 20 + bull', score: 350, darts: 21, hits: 7, shanghais: 0, doublesHit: 7, doublesThrown: 20, bullHit: false,
      steps: [
        ...Array.from({ length: 20 }, (_, i) => {
          const hit = MOCK_DOUBLES_HIT.includes(i + 1)
          return { number: i + 1, hit, points: hit ? 50 : 0 }
        }),
        { number: null, hit: false, points: 0 },
      ],
    },
    {
      id: 3, title: 'Shanghai 15 → 20', score: 214, darts: 18, hits: 3, shanghais: 1, doublesHit: 0, doublesThrown: 0, bullHit: false,
      steps: [15, 16, 17, 18, 19, 20].map((n) => (n === 19
        ? mockVolley(19, ['S19', 'D19', 'T19'], 214, true)
        : mockVolley(n, [null, null, null], 0))),
    },
  ],
  shanghais: 1,
  doublesHit: 7,
  doublesThrown: 20,
  targetHits: 18,
  totalDarts: 57,
}

// --- Preview SvgDartboard ---
const showDartboardPreview = ref(false)
const lastDart = ref(null)

// --- Preview GameInput (avec popover de sélection de mode) ---
const showGameInputPreview = ref(false)
const mockDarts = ref([])
function onMockDart(d) {
  if (mockDarts.value.length >= 3) mockDarts.value = []
  mockDarts.value = [...mockDarts.value, d]
}

// --- Preview X01CheckoutReview (revue des checkouts, départ fictif à 170) ---
const showCheckoutReviewPreview = ref(false)

// ─── Stats de fin de match fictives (2 joueurs, 3 legs) ──────────────────────
// scores: points par volée (volée de 3 fléchettes), 'B' = bust ; doubles: doubles tentés sur la dernière volée
function mockLeg(scores, { won = false, dartsToFinish = 3, doubles = 0 } = {}) {
  const volleys = scores.map(sc => (sc === 'B'
    ? { darts: [{}, {}, {}], bust: true, score: 0 }
    : { darts: [{}, {}, {}], bust: false, score: sc }))
  volleys[volleys.length - 1] = won
    ? { ...volleys[volleys.length - 1], dartsToFinish, doublesThrown: doubles }
    : { ...volleys[volleys.length - 1], doublesAttempted: doubles }
  return { volleys, won, checkoutScore: won ? scores[scores.length - 1] : null }
}
const mockMatchStats = buildMatchStats({
  startScore: 501,
  players: [{ name: 'Theotime', isMe: true }, { name: 'Pakitou' }],
  legsByPlayer: [
    [
      mockLeg([100, 85, 60, 140, 45, 41, 20, 10], { won: true, dartsToFinish: 2, doubles: 4 }),
      mockLeg([60, 81, 45, 100, 26, 'B', 0], { doubles: 3 }),
      mockLeg([180, 140, 60, 81, 40], { won: true, dartsToFinish: 1, doubles: 1 }),
    ],
    [
      mockLeg([45, 60, 41, 26, 85, 100, 60, 'B'], { doubles: 2 }),
      mockLeg([60, 100, 81, 140, 60, 40, 20], { won: true, dartsToFinish: 3, doubles: 2 }),
      mockLeg([41, 60, 85, 100], { doubles: 0 }),
    ],
  ],
})
// ─── X01MatchEnd — fin de match fictive (2 ou 4 joueurs) ──────────────────────
const matchEndPreview = ref(null) // null | 2 | 4
const mockMatchStats4 = buildMatchStats({
  startScore: 501,
  players: [{ name: 'Theotime', isMe: true }, { name: 'Pakitou' }, { name: 'Léa' }, { name: 'Max' }],
  legsByPlayer: [
    [mockLeg([100, 85, 60, 140, 45, 41, 30], { won: true, dartsToFinish: 2, doubles: 3 }), mockLeg([60, 81, 45, 100, 26], { doubles: 1 }), mockLeg([180, 140, 60, 81, 40], { won: true, dartsToFinish: 1, doubles: 1 })],
    [mockLeg([45, 60, 41, 26, 85, 100], { doubles: 0 }), mockLeg([60, 100, 81, 140, 60, 60], { won: true, dartsToFinish: 3, doubles: 2 }), mockLeg([41, 60, 85, 100], { doubles: 0 })],
    [mockLeg([60, 41, 45, 60, 26, 81], { doubles: 1 }), mockLeg([45, 26, 60, 41, 85], { doubles: 0 }), mockLeg([60, 60, 45, 26], { doubles: 0 })],
    [mockLeg([26, 45, 41, 60, 45, 26], { doubles: 0 }), mockLeg([41, 60, 26, 45, 60], { doubles: 1 }), mockLeg([45, 41, 60, 26], { doubles: 0 })],
  ],
})
const seg    = (label) => ALL_SEGMENTS.find(s => s.label === label)
const aimed  = (target, hit) => ({ ...seg(hit), target: seg(target) })
const volley = (darts) => ({ darts, bust: false, score: darts.reduce((sum, d) => sum + d.pts, 0) })
const mockCheckoutAnalysis = analyzeLegs([
  { volleys: [
    volley([aimed('T20', 'T20'), aimed('T20', '20'), aimed('T20', 'T18')]),
    volley([aimed('D18', '18'), aimed('D9', 'D9')]),
  ] },
  { volleys: [
    volley([aimed('T20', 'T20'), aimed('T20', 'T20'), aimed('Bull', 'Outer')]),
    volley([aimed('D8', '9'), aimed('D8', '8'), aimed('D4', 'D4')]),
  ] },
], 170)

// --- Preview StatsSessionDetail : match X01 joué dans le championnat fictif ---
const showTournamentSessionPreview = ref(false)
const mockTournamentSession = {
  id: 'mock-session', played_at: '2026-10-12T19:30:00Z', start_score: 501, legs_played: 3,
  tournament_id: mockChampionshipOngoing.tournament.id,
  tournaments: { name: mockChampionshipOngoing.tournament.name, format: 'championship' },
  match_stats: mockMatchStats,
  settings: { legsToWin: 2, humanName: 'Theotime', humanLegsWon: 2, opponents: [{ name: 'Pakitou', legsWon: 1 }] },
}
// Same match under the three origins: normal, online, tournament
const sessionKind = ref('tournament')
const previewSession = computed(() => {
  if (sessionKind.value === 'tournament') return mockTournamentSession
  return {
    ...mockTournamentSession,
    tournament_id: null,
    tournaments: null,
    settings: {
      ...mockTournamentSession.settings,
      ...(sessionKind.value === 'online' ? { online: { matchId: 'mock-online' } } : {}),
    },
  }
})
function openSessionPreview(kind) {
  sessionKind.value = kind
  showTournamentSessionPreview.value = true
}
function openMockSessionTournament() {
  showTournamentSessionPreview.value   = false
  showChampionshipOngoingPreview.value = true
}

// --- Preview StatsWarmupDetailView ---
const showWarmupDetailPreview = ref(false)
const D16 = { sector: 16, type: 'D' }
const T20 = { sector: 20, type: 'T' }
const mockWarmupSessions = [
  { id: '1', played_at: '2025-11-02T10:00:00Z', accuracy: 55, total_darts: 20, hits: 11, duration_s: 300, settings: { zoneRecap: [{ zones: [D16], total: 20, hits: 9, accuracy: 45, durationMs: 300000 }] } },
  { id: '2', played_at: '2026-01-05T10:00:00Z', accuracy: 62, total_darts: 40, hits: 25, duration_s: 480, settings: { points: 1164, bestStreak: 5, zoneRecap: [{ zones: [D16], total: 20, hits: 12, accuracy: 60, durationMs: 240000, points: 384, bestStreak: 4 }, { zones: [T20], total: 20, hits: 13, accuracy: 65, durationMs: 240000, points: 780, bestStreak: 5 }] } },
  { id: '3', played_at: '2026-02-12T10:00:00Z', accuracy: 68, total_darts: 30, hits: 21, duration_s: 360, settings: { zoneRecap: [{ zones: [T20], total: 30, hits: 21, accuracy: 70, durationMs: 360000 }] } },
  { id: '4', played_at: '2026-03-20T10:00:00Z', accuracy: 71, total_darts: 30, hits: 21, duration_s: 360, settings: { zoneRecap: [{ zones: [D16], total: 30, hits: 21, accuracy: 70, durationMs: 360000 }] } },
  { id: '5', played_at: '2026-07-01T09:00:00Z', accuracy: 80, total_darts: 40, hits: 33, duration_s: 420, settings: { points: 1608, bestStreak: 9, zoneRecap: [{ zones: [D16, T20], total: 40, hits: 33, accuracy: 82, durationMs: 420000, points: 1608, bestStreak: 9 }] } },
  { id: '6', played_at: '2026-07-01T18:30:00Z', accuracy: 58, total_darts: 25, hits: 15, duration_s: 300, settings: { zoneRecap: [{ zones: [T20], total: 25, hits: 15, accuracy: 60, durationMs: 300000 }] } },
]

// --- Overlays / modals ---
const unlockBadges        = ref([])
const showBadgeDetail     = ref(false)
const badgeDetail         = ref(null)
const badgeProgress       = ref(null)
const showGameMenu        = ref(false)
const showEmailModal      = ref(false)
const showPasswordModal   = ref(false)
const showDoublesModal    = ref(false)
const showCheckoutModal   = ref(false)

// Mock data
const mockBadge = { ...BADGES[0], unlockedAt: new Date().toISOString() }
const mockLockedBadge = BADGES.find(b => b.id === 'darts_1000') ?? BADGES[6]
const mockProgress = { current: 430, target: 1000, suffix: '' }

function showUnlockOne() {
  unlockBadges.value = [BADGES[0]]
}
function showUnlockMany() {
  unlockBadges.value = BADGES.slice(0, 3)
}
function openBadgeUnlocked() {
  badgeDetail.value   = mockBadge
  badgeProgress.value = null
  showBadgeDetail.value = true
}
function openBadgeLocked() {
  badgeDetail.value   = { ...mockLockedBadge, unlockedAt: null }
  badgeProgress.value = mockProgress
  showBadgeDetail.value = true
}

const buttonTones = ['orange', 'blue', 'green', 'cyan', 'red', 'online', 'tournament', 'wine', 'black', 'danger', 'inverse', 'muted']
const buttonVariants = ['primary', 'secondary', 'ghost', 'surface', 'link']
const iconButtonVariants = ['bare', 'surface', 'outline', 'translucent', 'filled']

function go(name, params) {
  router.push({ name, params })
}

// --- Mock data FriendsView ---
const mockFriends = [
  { friendshipId: '1', id: 'u1', first_name: 'Lucas',  username: 'luca92',   friend_code: 'DMC-A4X7' },
  { friendshipId: '2', id: 'u2', first_name: null,      username: 'dartking', friend_code: 'DMC-B8K2' },
]
const mockReceived = [
  { friendshipId: '3', id: 'u3', first_name: 'Emma',   username: 'emma_d',   friend_code: 'DMC-C1Z9' },
]
const mockSent = [
  { friendshipId: '4', id: 'u4', first_name: null,      username: 'pro180',   friend_code: 'DMC-D5P3' },
]

// --- Mock data ProfileView ---
const mockProfileData = {
  profile: { first_name: 'Théotime', last_name: 'Lameyre', username: 'Lameyreguez' },
  stats: { totalSessions: 68, totalDarts: 7358, avgAccuracy: 37 },
  friends: mockFriends,
  pendingCount: mockReceived.length,
  badges: BADGES.slice(0, 22).map((b, i) => ({ ...b, unlockedAt: daysAgo(i + 1) })).reverse(),
}
</script>

<template>
  <div class="dev">
    <h1 class="dev__title">🛠 Dev Playground</h1>

    <section class="dev__section">
      <h2 class="dev__section-title">Calcul</h2>
        <div class="dev__group">
          <h3 class="dev__group-title">Réglages</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="go('score-settings')">Réglages Score</button>
          </div>
        </div>
    </section>

    <section class="dev__section">
      <h2 class="dev__section-title">Échauffement</h2>
        <div class="dev__group">
          <h3 class="dev__group-title">Réglages</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="go('warmup-settings')">Réglages Warmup</button>
          </div>
        </div>
    </section>

    <section class="dev__section">
      <h2 class="dev__section-title">Checkout Streak</h2>
        <div class="dev__group">
          <h3 class="dev__group-title">Réglages</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="go('streak-settings')">Réglages Checkout Streak</button>
          </div>
        </div>
        <div class="dev__group">
          <h3 class="dev__group-title">En jeu</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="openMockStreakGame(true)">Route affichée</button>
            <button class="dev__btn" @click="openMockStreakGame(false)">Sans route</button>
          </div>
        </div>
        <div class="dev__group">
          <h3 class="dev__group-title">Fin</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="streakRecapPreview = true">Récap de session</button>
          </div>
        </div>
    </section>

    <section class="dev__section">
      <h2 class="dev__section-title">JDC Challenge</h2>
        <div class="dev__group">
          <h3 class="dev__group-title">Réglages</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="go('jdc-settings')">Réglages JDC</button>
          </div>
        </div>
        <div class="dev__group">
          <h3 class="dev__group-title">En jeu</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="openMockJdcGame">Partie JDC</button>
          </div>
        </div>
        <div class="dev__group">
          <h3 class="dev__group-title">Fin</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="showJdcRecapPreview = true">Récap — fin de partie</button>
          </div>
        </div>
    </section>

    <section class="dev__section">
      <h2 class="dev__section-title">Checkouts</h2>
        <div class="dev__group">
          <h3 class="dev__group-title">Réglages</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="go('checkout-settings')">Réglages Checkouts</button>
            <button class="dev__btn" @click="go('checkout-wiki')">Wiki Checkouts</button>
            <button class="dev__btn" @click="go('checkout-wiki-detail', { score: 170 })">Wiki Checkout — Détail</button>
          </div>
        </div>
        <div class="dev__group">
          <h3 class="dev__group-title">En jeu</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="openMockCheckoutGame('review')">Révision libre</button>
            <button class="dev__btn" @click="openMockCheckoutGame('quiz')">Quiz noté</button>
          </div>
        </div>
        <div class="dev__group">
          <h3 class="dev__group-title">Fin</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="checkoutRecapPreview = 'quiz'">Récap — quiz</button>
            <button class="dev__btn" @click="checkoutRecapPreview = 'review'">Récap — révision</button>
          </div>
        </div>
    </section>

    <section class="dev__section">
      <h2 class="dev__section-title">501</h2>
        <div class="dev__group">
          <h3 class="dev__group-title">Réglages</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="go('x01-settings')">Réglages 501</button>
            <button class="dev__btn" @click="go('x01-starter')">Qui commence</button>
          </div>
        </div>
        <div class="dev__group">
          <h3 class="dev__group-title">En jeu</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="go('x01-game')">Partie 501</button>
            <button class="dev__btn" @click="showDartboardPreview = true">Cible SVG</button>
            <button class="dev__btn" @click="showGameInputPreview = true">Saisie — GameInput</button>
            <button class="dev__btn" @click="showGameMenu = true">Menu de partie</button>
            <button class="dev__btn" @click="showDoublesModal = true">Doubles tentés</button>
            <button class="dev__btn" @click="showCheckoutModal = true">Checkout</button>
          </div>
        </div>
        <div class="dev__group">
          <h3 class="dev__group-title">Fin</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="matchEndPreview = 2">Fin de match — 2 joueurs</button>
            <button class="dev__btn" @click="matchEndPreview = 4">Fin de match — 4 joueurs</button>
            <button class="dev__btn" @click="showCheckoutReviewPreview = true">Revue des checkouts</button>
          </div>
        </div>
    </section>

    <section class="dev__section">
      <h2 class="dev__section-title">501 en ligne</h2>
        <div class="dev__group">
          <h3 class="dev__group-title">Réglages</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="showOnlineSettingsPreview = true">Réglages (amis fictifs)</button>
            <button class="dev__btn" @click="go('online-settings')">Réglages (réel)</button>
          </div>
        </div>
        <div class="dev__group">
          <h3 class="dev__group-title">Salle d'attente et défis</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="onlineLobbyPreview = { match: mockOnlineMatch('invited'), myId: 'me' }">Invitation envoyée (hôte)</button>
            <button class="dev__btn" @click="onlineLobbyPreview = { match: mockOnlineMatch('invited'), myId: 'u1' }">Invitation reçue (invité)</button>
            <button class="dev__btn" @click="onlineLobbyPreview = { match: mockOnlineMatch('accepted'), myId: 'me' }">Bull — choix du premier joueur (hôte)</button>
            <button class="dev__btn" @click="onlineLobbyPreview = { match: mockOnlineMatch('accepted'), myId: 'u1' }">Bull — attente (invité)</button>
            <button class="dev__btn" @click="onlineLobbyPreview = { match: mockOnlineMatch('declined'), myId: 'me' }">Invitation refusée</button>
            <button class="dev__btn" @click="challengePreview = 'online'">Alerte défi — 501 en ligne</button>
          </div>
        </div>
    </section>

    <section class="dev__section">
      <h2 class="dev__section-title">Bats un pro</h2>
        <div class="dev__group">
          <div class="dev__buttons">
            <button class="dev__btn" @click="go('pro-settings')">Réglages Bats un pro</button>
            <button class="dev__btn" @click="openMockProGame">Partie — 1 set</button>
          </div>
        </div>
    </section>

    <section class="dev__section">
      <h2 class="dev__section-title">Tactics</h2>
        <div class="dev__group">
          <h3 class="dev__group-title">Réglages</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="go('tactics-settings')">Réglages Tactics</button>
            <button class="dev__btn" @click="go('tactics-starter')">Qui commence</button>
          </div>
        </div>
        <div class="dev__group">
          <h3 class="dev__group-title">En jeu</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="openMockTacticsGame({ playerCount: 2 })">Partie — 2 joueurs</button>
            <button class="dev__btn" @click="openMockTacticsGame({ playerCount: 3 })">Partie — 3 joueurs</button>
            <button class="dev__btn" @click="openMockTacticsGame({ playerCount: 4 })">Partie — 4 joueurs</button>
            <button class="dev__btn" @click="openMockTacticsGame({ playerCount: 1 })">Partie — solo</button>
          </div>
        </div>
    </section>

    <section class="dev__section">
      <h2 class="dev__section-title">Tournois</h2>
        <div class="dev__group">
          <h3 class="dev__group-title">Réglages</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="go('tournaments')">Liste des tournois</button>
            <button class="dev__btn" @click="go('tournament-settings')">Création</button>
            <button class="dev__btn" @click="showTournamentJoinPreview = true">Page "Rejoindre par code"</button>
          </div>
        </div>
        <div class="dev__group">
          <h3 class="dev__group-title">En cours</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="showTournamentByesPreview = true">Bracket 5 joueurs (avec byes)</button>
            <button class="dev__btn" @click="showTournamentDoubleElimPreview = true">Bracket 4 joueurs (double élimination)</button>
            <button class="dev__btn" @click="showChampionshipOngoingPreview = true">Championnat 9 joueurs aller-retour en cours</button>
            <button class="dev__btn" @click="showChampionshipPlayoffsPreview = true">Championnat 4 joueurs aller-retour + finale</button>
            <button class="dev__btn" @click="showTournamentPendingPreview = true">Tournoi pas démarré (Infos/Participants)</button>
          </div>
        </div>
        <div class="dev__group">
          <h3 class="dev__group-title">Match de tournoi</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="openMockTournamentMatch">Partie ("Retour au bracket")</button>
            <button class="dev__btn" @click="challengePreview = 'tournament'">Alerte défi — match de tournoi</button>
            <button class="dev__btn" @click="onlineLobbyPreview = { match: mockOnlineMatch('invited', 'mock-match'), myId: 'me' }">Invitation envoyée</button>
            <button class="dev__btn" @click="onlineLobbyPreview = { match: mockOnlineMatch('accepted', 'mock-match'), myId: 'me' }">Bull (hôte)</button>
          </div>
        </div>
    </section>

    <section class="dev__section">
      <h2 class="dev__section-title">Stats</h2>
        <div class="dev__group">
          <h3 class="dev__group-title">Écrans</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="go('stats')">Stats</button>
            <button class="dev__btn" @click="showWarmupDetailPreview = true">Détail échauffement</button>
            <button class="dev__btn" @click="openSessionPreview('tournament')">Détail match 501 — tournoi</button>
            <button class="dev__btn" @click="openSessionPreview('online')">Détail match 501 — en ligne</button>
            <button class="dev__btn" @click="openSessionPreview('normal')">Détail match 501 — normal</button>
          </div>
        </div>
    </section>

    <section class="dev__section">
      <h2 class="dev__section-title">Application</h2>
        <div class="dev__group">
          <h3 class="dev__group-title">Accueil et navigation</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="showHomePreview = true">Accueil (données fictives)</button>
            <button class="dev__btn" @click="showLobbyPreview = true">Jouer</button>
            <button class="dev__btn" @click="go('home')">Home</button>
            <button class="dev__btn" @click="go('play')">Lobby (Jouer)</button>
          </div>
        </div>
        <div class="dev__group">
          <h3 class="dev__group-title">Profil et social</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="showProfilePreview = true">Profil (données fictives)</button>
            <button class="dev__btn" @click="go('profile-edit')">Édition profil</button>
            <button class="dev__btn" @click="go('badges')">Badges</button>
            <button class="dev__btn" @click="showFriendsPreview = true">Amis (données fictives)</button>
            <button class="dev__btn" @click="showEmailModal = true">Changer email</button>
            <button class="dev__btn" @click="showPasswordModal = true">Changer mot de passe</button>
          </div>
        </div>
        <div class="dev__group">
          <h3 class="dev__group-title">Badges</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="showUnlockOne">Badge débloqué (1)</button>
            <button class="dev__btn" @click="showUnlockMany">Badges débloqués (3)</button>
            <button class="dev__btn" @click="openBadgeUnlocked">Détail badge (débloqué)</button>
            <button class="dev__btn" @click="openBadgeLocked">Détail badge (verrouillé + progression)</button>
          </div>
        </div>
        <div class="dev__group">
          <h3 class="dev__group-title">Authentification</h3>
          <div class="dev__buttons">
            <button class="dev__btn" @click="go('login')">Login</button>
            <button class="dev__btn" @click="go('register')">Register</button>
          </div>
        </div>
    </section>

    <section class="dev__section">
      <h2 class="dev__section-title">Boutons</h2>
        <div class="dev__group">
          <h3 class="dev__group-title">Variantes (tone orange)</h3>
          <div class="dev__button-grid">
            <AppButton v-for="v in buttonVariants" :key="v" :variant="v" size="small" :block="false">{{ v }}</AppButton>
          </div>
        </div>
        <div class="dev__group">
          <h3 class="dev__group-title">Tons (primary)</h3>
          <div class="dev__button-grid">
            <AppButton v-for="t in buttonTones" :key="t" :tone="t" size="small" :block="false">{{ t }}</AppButton>
          </div>
        </div>
        <div class="dev__group">
          <h3 class="dev__group-title">Tons (secondary)</h3>
          <div class="dev__button-grid">
            <AppButton v-for="t in buttonTones" :key="t" variant="secondary" :tone="t" size="small" :block="false">{{ t }}</AppButton>
          </div>
        </div>
        <div class="dev__group">
          <h3 class="dev__group-title">Tailles, icônes, états</h3>
          <div class="dev__button-stack">
            <AppButton>big</AppButton>
            <AppButton size="md">md</AppButton>
            <AppButton size="cta" tone="blue" icon-end="arrow-right">cta</AppButton>
            <AppButton size="md" variant="secondary" tone="danger" icon="exit">icône + danger</AppButton>
            <AppButton size="md" variant="surface" align="start" icon="close">align start</AppButton>
            <AppButton size="small" rounded="full" active>active</AppButton>
            <AppButton disabled>disabled</AppButton>
          </div>
        </div>
        <div class="dev__group">
          <h3 class="dev__group-title">IconButton</h3>
          <div class="dev__icon-grid">
            <IconButton v-for="v in iconButtonVariants" :key="v" :variant="v" icon="close" label="Fermer" />
            <IconButton variant="filled" size="xl" icon="close" label="Fermer" color="#7C3AED" />
          </div>
        </div>
    </section>

    <!-- Game Over en aperçu (a besoin d'un conteneur) -->

    <!-- Composants montés -->
    <BadgeUnlockOverlay :badges="unlockBadges" @done="unlockBadges = []" />
    <BadgeDetailModal :show="showBadgeDetail" :badge="badgeDetail" :progress="badgeProgress"
      @close="showBadgeDetail = false" />
    <GameMenuModal :show="showGameMenu" @close="showGameMenu = false"
      @finish="showGameMenu = false" @quit="showGameMenu = false" />
    <ChangeEmailModal :show="showEmailModal" current-email="test@exemple.com"
      @close="showEmailModal = false" @save="showEmailModal = false" />
    <ChangePasswordModal :show="showPasswordModal"
      @close="showPasswordModal = false" @save="showPasswordModal = false" />
    <X01DoublesModal :show="showDoublesModal" @confirm="showDoublesModal = false" />
    <X01CheckoutModal :show="showCheckoutModal" :default-darts="2" :checkout-score="40"
      @confirm="showCheckoutModal = false" />

    <!-- HomeView plein écran -->
    <div v-if="showHomePreview" class="dev__fullscreen-preview">
      <HomeView
        :mock-activity="mockHomeActivity"
        :mock-badges="mockHomeBadges"
        :mock-tournaments="mockHomeTournaments"
        :mock-sessions="mockHomeSessions"
      />
      <button class="dev__close-preview" @click="showHomePreview = false">✕ Fermer</button>
    </div>

    <!-- LobbyView plein écran -->
    <div v-if="showLobbyPreview" class="dev__fullscreen-preview">
      <LobbyView />
      <button class="dev__close-preview" @click="showLobbyPreview = false">✕ Fermer</button>
    </div>

    <!-- FriendsView plein écran -->
    <div v-if="showFriendsPreview" class="dev__fullscreen-preview">
      <FriendsView
        :mock-friends="mockFriends"
        :mock-received="mockReceived"
        :mock-sent="mockSent"
        :mock-friend-code="'DMC-X7K2'"
      />
      <button class="dev__close-preview" @click="showFriendsPreview = false">✕ Fermer</button>
    </div>

    <!-- ProfileView plein écran -->
    <div v-if="showProfilePreview" class="dev__fullscreen-preview">
      <ProfileView :mock-data="mockProfileData" />
      <button class="dev__close-preview" @click="showProfilePreview = false">✕ Fermer</button>
    </div>

    <!-- CheckoutRecap plein écran -->
    <div v-if="checkoutRecapPreview" class="dev__fullscreen-preview dev__co-recap">
      <CheckoutRecap
        :variant="checkoutRecapPreview"
        :session-stats="mockCheckoutStats"
        :results="mockCheckoutResults"
        :reviewed-count="14"
        :review-total="20"
        @restart="checkoutRecapPreview = null"
        @home="checkoutRecapPreview = null"
      />
      <button class="dev__close-preview" @click="checkoutRecapPreview = null">✕ Fermer</button>
    </div>

    <!-- StreakRecap plein écran -->
    <div v-if="streakRecapPreview" class="dev__fullscreen-preview dev__co-recap">
      <StreakRecap
        :session-stats="mockStreakStats"
        :results="mockStreakResults"
        :record="12"
        @restart="streakRecapPreview = false"
        @home="streakRecapPreview = false"
      />
      <button class="dev__close-preview" @click="streakRecapPreview = false">✕ Fermer</button>
    </div>

    <!-- JdcEndRecap plein écran -->
    <div v-if="showJdcRecapPreview" class="dev__fullscreen-preview dev__co-recap">
      <JdcEndRecap :summary="mockJdcSummary" @restart="showJdcRecapPreview = false" @home="showJdcRecapPreview = false" />
      <button class="dev__close-preview" @click="showJdcRecapPreview = false">✕ Fermer</button>
    </div>

    <!-- SvgDartboard plein écran -->
    <div v-if="showDartboardPreview" class="dev__fullscreen-preview dev__dartboard-preview">
      <SvgDartboard zoomable @dart="lastDart = $event" />
      <pre class="dev__dartboard-log">{{ lastDart ? JSON.stringify(lastDart) : 'Tape une zone…' }}</pre>
      <button class="dev__close-preview" @click="showDartboardPreview = false">✕ Fermer</button>
    </div>

    <!-- GameInput plein écran -->
    <div v-if="showGameInputPreview" class="dev__fullscreen-preview dev__gameinput-preview">
      <GameInput
        :darts="mockDarts"
        @dart="onMockDart"
        @miss="onMockDart({ type: 'miss', sector: null, pts: 0, label: 'Miss' })"
        @undo="mockDarts = mockDarts.slice(0, -1)"
      />
      <button class="dev__close-preview" @click="showGameInputPreview = false">✕ Fermer</button>
    </div>

    <div v-if="matchEndPreview" class="dev__fullscreen-preview">
      <X01MatchEnd
        class="dev__match-end"
        :match-stats="matchEndPreview === 4 ? mockMatchStats4 : mockMatchStats"
        :winner-index="0"
        subtitle="501 · premier à 2 manches · 3 jouées"
        :checkout-analysis="matchEndPreview === 2 ? mockCheckoutAnalysis : null"
        @home="matchEndPreview = null"
        @replay="matchEndPreview = null"
      />
      <button class="dev__close-preview" @click="matchEndPreview = null">✕ Fermer</button>
    </div>

    <!-- StatsWarmupDetailView plein écran -->
    <div v-if="showCheckoutReviewPreview" class="dev__fullscreen-preview dev__gameinput-preview">
      <X01CheckoutReview :analysis="mockCheckoutAnalysis" />
      <button class="dev__close-preview" @click="showCheckoutReviewPreview = false">✕ Fermer</button>
    </div>

    <!-- Overlay fixed avec son propre bouton retour -->
    <StatsSessionDetail
      :show="showTournamentSessionPreview"
      :session="previewSession"
      mode="x01"
      @close="showTournamentSessionPreview = false"
      @open-tournament="openMockSessionTournament"
    />

    <div v-if="showWarmupDetailPreview" class="dev__fullscreen-preview">
      <StatsWarmupDetailView :mock-sessions="mockWarmupSessions" />
      <button class="dev__close-preview" @click="showWarmupDetailPreview = false">✕ Fermer</button>
    </div>

    <OnlineChallengeAlert
      v-if="challengePreview"
      opponent-name="Test3" my-name="Théotime" :start-score="101" :legs-to-win="2"
      :tone="challengePreview"
      :tournament="challengePreview === 'tournament' ? { name: 'Tournoi du 25/10/2026', round: 'Finale' } : null"
      @accept="challengePreview = null" @later="challengePreview = null" @decline="challengePreview = null"
    />

    <!-- TournamentView plein écran (byes) -->
    <div v-if="showTournamentByesPreview" class="dev__fullscreen-preview">
      <TournamentView :mock-tournament="mockTournamentByes" />
      <button class="dev__close-preview" @click="showTournamentByesPreview = false">✕ Fermer</button>
    </div>

    <!-- TournamentView plein écran (double élimination) -->
    <div v-if="showTournamentDoubleElimPreview" class="dev__fullscreen-preview">
      <TournamentView :mock-tournament="mockTournamentDoubleElim" />
      <button class="dev__close-preview" @click="showTournamentDoubleElimPreview = false">✕ Fermer</button>
    </div>

    <!-- TournamentView plein écran (championnat en cours) -->
    <div v-if="showChampionshipOngoingPreview" class="dev__fullscreen-preview">
      <TournamentView :mock-tournament="mockChampionshipOngoing" />
      <button class="dev__close-preview" @click="showChampionshipOngoingPreview = false">✕ Fermer</button>
    </div>

    <!-- TournamentView plein écran (championnat + playoffs) -->
    <div v-if="showChampionshipPlayoffsPreview" class="dev__fullscreen-preview">
      <TournamentView :mock-tournament="mockChampionshipPlayoffs" />
      <button class="dev__close-preview" @click="showChampionshipPlayoffsPreview = false">✕ Fermer</button>
    </div>

    <!-- TournamentView plein écran (pas démarré) -->
    <div v-if="showTournamentPendingPreview" class="dev__fullscreen-preview">
      <TournamentView :mock-tournament="mockTournamentPending" />
      <button class="dev__close-preview" @click="showTournamentPendingPreview = false">✕ Fermer</button>
    </div>

    <!-- OnlineMatchLobbyView plein écran -->
    <div v-if="showOnlineSettingsPreview" class="dev__fullscreen-preview">
      <OnlineSettingsView :mock-friends="mockFriends" />
      <button class="dev__close-preview" @click="showOnlineSettingsPreview = false">✕ Fermer</button>
    </div>

    <div v-if="onlineLobbyPreview" class="dev__fullscreen-preview">
      <OnlineMatchLobbyView :mock="onlineLobbyPreview" />
      <button class="dev__close-preview" @click="onlineLobbyPreview = null">✕ Fermer</button>
    </div>

    <!-- TournamentJoinView plein écran -->
    <div v-if="showTournamentJoinPreview" class="dev__fullscreen-preview">
      <TournamentJoinView :mock-preview="mockJoinPreview" />
      <button class="dev__close-preview" @click="showTournamentJoinPreview = false">✕ Fermer</button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.dev {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  max-width: 420px;
  margin: 0 auto;
  padding: $padding-lg $padding-md calc($padding-xxl + 64px);
  gap: $gap-xl;

  &__title {
    @include title-xl;
    color: $text-color;
  }

  &__section {
    display: flex;
    flex-direction: column;
    gap: $gap-sm;
  }

  &__group {
    display: flex;
    flex-direction: column;
    gap: $gap-xs;
  }

  &__group-title {
    @include text-xs;
    color: $muted;
  }

  &__section-title {
    @include title-sm;
    color: $muted;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    padding-bottom: $gap-xs;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }

  &__buttons {
    display: flex;
    flex-direction: column;
    gap: $gap-xs;
  }

  &__btn {
    background: rgba(255, 255, 255, 0.06);
    border-radius: $radius-sm;
    padding: $padding-sm $padding-md;
    color: $text-color;
    @include text-sm;
    text-align: left;
    transition: background 0.15s;

    &:active { background: rgba(255, 255, 255, 0.12); }
  }

  &__button-grid {
    display: flex;
    flex-wrap: wrap;
    gap: $gap-xs;
  }

  &__button-stack {
    display: flex;
    flex-direction: column;
    gap: $gap-xs;
  }

  &__icon-grid {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: $gap-xs;
  }

  &__fullscreen-preview {
    position: fixed;
    inset: 0;
    background: $bg;
    overflow-y: auto;
    z-index: 90;
  }

  &__match-end {
    height: 100%;
  }

  &__co-recap {
    display: flex;
    flex-direction: column;
  }

  &__gameinput-preview {
    display: flex;
    flex-direction: column;
    padding: $padding-lg $padding-md calc($padding-xxl + 64px);
    gap: $gap-md;
  }

  &__dartboard-preview {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: $gap-lg;
    padding: $padding-lg;
  }

  &__dartboard-log {
    @include text-sm;
    color: $muted;
    font-family: monospace;
  }

  &__close-preview {
    @include title-sm;
    position: fixed;
    bottom: calc($padding-lg + env(safe-area-inset-bottom));
    right: $padding-md;
    background: $orange;
    color: $white;
    padding: $padding-sm $padding-md;
    border-radius: $radius-pill;
    z-index: 100;
    box-shadow: 0 4px 16px rgba(0,0,0,0.4);
  }
}
</style>
