import { defineStore } from 'pinia'
import { supabase } from '../lib/supabase.js'
import { useAuthStore } from './authStore.js'
import { bestDayStreak, maxSessionsInWindow } from '../utils/activityDays.js'

// A win is recorded in the session settings: against the bot via aiLegsWon, otherwise against the opponents' legs
function isX01Win(settings) {
  const mine = settings?.humanLegsWon
  if (mine == null) return false
  if (settings.aiLegsWon != null) return mine > settings.aiLegsWon
  const opponents = settings.opponents
  return Array.isArray(opponents) && opponents.length > 0 && mine > Math.max(...opponents.map(o => o.legsWon ?? 0))
}

export const useDbStore = defineStore('db', () => {
  function getUser() {
    return useAuthStore().user
  }

  async function saveGameSession({ correctCount, totalQuestions, bestStreak, settings }) {
    const user = getUser()
    if (!user) return
    const { error } = await supabase.from('game_sessions').insert({
      user_id:         user.id,
      correct_count:   correctCount,
      total_questions: totalQuestions,
      best_streak:     bestStreak,
      settings,
    })
    if (error) console.error('[dbStore] saveGameSession:', error.message)
  }

  async function saveWarmupSession({ zones, totalDarts, hits, durationS, settings }) {
    const user = getUser()
    if (!user) return
    const accuracy = totalDarts > 0 ? Math.round((hits / totalDarts) * 100) : 0
    const zoneLabel = Array.isArray(zones)
      ? zones.map(z => {
          if (z.sector === null) return z.type === 'B' ? 'Bull' : z.type === 'SB' ? 'Outer' : 'Bull (tout)'
          const t = { S: 'S', D: 'D', T: 'T', A: '' }[z.type] ?? ''
          return `${t}${z.sector}`.trim()
        }).join('+')
      : zones
    const { error } = await supabase.from('warmup_sessions').insert({
      user_id:     user.id,
      zone:        zoneLabel,
      total_darts: totalDarts,
      hits,
      accuracy,
      duration_s:  durationS,
      settings,
    })
    if (error) console.error('[dbStore] saveWarmupSession:', error.message)
  }

  /**
   * SQL à exécuter dans Supabase pour créer la table x01_sessions :
   *
   * CREATE TABLE public.x01_sessions (
   *   id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
   *   user_id             uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL,
   *   played_at           timestamptz DEFAULT now(),
   *   start_score         int NOT NULL,
   *   legs_played         int NOT NULL,
   *   avg_volley          numeric,
   *   avg_9darts          numeric,
   *   avg_darts_to_finish numeric,
   *   min_darts           int,
   *   max_darts           int,
   *   highest_finish      int,
   *   highest_volley      int,
   *   doubles_hit          int,
   *   doubles_attempted    int,
   *   volley_distribution  jsonb,
   *   leg_averages         jsonb,
   *   total_darts          int,
   *   settings             jsonb
   * );
   * -- Migration si la table existe déjà :
   * ALTER TABLE public.x01_sessions
   *   ADD COLUMN IF NOT EXISTS doubles_hit          int,
   *   ADD COLUMN IF NOT EXISTS doubles_attempted     int,
   *   ADD COLUMN IF NOT EXISTS volley_distribution   jsonb,
   *   ADD COLUMN IF NOT EXISTS leg_averages          jsonb,
   *   ADD COLUMN IF NOT EXISTS total_darts           int;
   * ALTER TABLE public.x01_sessions ENABLE ROW LEVEL SECURITY;
   * CREATE POLICY "Users manage own x01_sessions"
   *   ON public.x01_sessions FOR ALL USING (auth.uid() = user_id);
   */
  // stats is null for a player who threw no dart (opponent finished first in a
  // local tournament match): the session is still saved, the match counts as played
  function x01SessionRow({ startScore, legsPlayed, stats, matchStats = null, settings, tournamentId = null, tournamentMatchId = null }) {
    return {
      start_score:         startScore,
      legs_played:         legsPlayed,
      avg_volley:          stats?.avgVolley          ?? null,
      avg_9darts:          stats?.avg9darts          ?? null,
      avg_darts_to_finish: stats?.avgDartsToFinish   ?? null,
      min_darts:           stats?.bestLeg?.darts     ?? null,
      max_darts:           stats?.worstLeg?.darts    ?? null,
      highest_finish:      stats?.highestFinish      ?? null,
      highest_volley:      stats?.highestVolley      ?? null,
      doubles_hit:         stats?.doublesHit         ?? null,
      doubles_attempted:   stats?.doublesAttempted   ?? null,
      volley_distribution: stats?.volleyDistribution ?? null,
      leg_averages:        stats?.legAverages        ?? null,
      total_darts:         stats?.totalDarts         ?? null,
      match_stats:         matchStats,
      settings,
      tournament_id:       tournamentId,
      tournament_match_id: tournamentMatchId,
    }
  }

  async function saveX01Session(session) {
    const user = getUser()
    if (!user) return null
    const { data, error } = await supabase.from('x01_sessions')
      .insert({ user_id: user.id, ...x01SessionRow(session) })
      .select().single()
    if (error) {
      console.error('[dbStore] saveX01Session:', error.message)
      return null
    }
    return data
  }

  // Match de tournoi local : la session est enregistrée sur le compte du joueur,
  // pas forcément celui de l'appareil (cf. save_tournament_x01_session).
  async function saveTournamentX01Session({ matchId, participantId, session }) {
    const { error } = await supabase.rpc('save_tournament_x01_session', {
      p_match_id:       matchId,
      p_participant_id: participantId,
      p_session:        x01SessionRow(session),
    })
    if (error) console.error('[dbStore] saveTournamentX01Session:', error.message)
  }

  /**
   * SQL à exécuter dans Supabase pour créer la table tactics_sessions :
   *
   * CREATE TABLE public.tactics_sessions (
   *   id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
   *   user_id      uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL,
   *   played_at    timestamptz DEFAULT now(),
   *   legs_played  int NOT NULL,
   *   total_darts  int,
   *   avg_darts    numeric,
   *   min_darts    int,
   *   max_darts    int,
   *   settings     jsonb
   * );
   * ALTER TABLE public.tactics_sessions ENABLE ROW LEVEL SECURITY;
   * CREATE POLICY "Users manage own tactics_sessions"
   *   ON public.tactics_sessions FOR ALL USING (auth.uid() = user_id);
   */
  async function saveTacticsSession({ legsPlayed, stats, settings }) {
    const user = getUser()
    if (!user) return null
    const { data, error } = await supabase.from('tactics_sessions').insert({
      user_id:     user.id,
      legs_played: legsPlayed,
      total_darts: stats.totalDarts ?? null,
      avg_darts:   stats.avgDarts   ?? null,
      min_darts:   stats.bestLeg?.darts  ?? null,
      max_darts:   stats.worstLeg?.darts ?? null,
      settings,
    }).select().single()
    if (error) {
      console.error('[dbStore] saveTacticsSession:', error.message)
      return null
    }
    return data
  }

  async function fetchTacticsSessions(limit = 20) {
    const user = getUser()
    if (!user) return []
    const { data, error } = await supabase
      .from('tactics_sessions')
      .select('*')
      .eq('user_id', user.id)
      .order('played_at', { ascending: false })
      .limit(limit)
    if (error) return []
    return data
  }

  async function deleteTacticsSession(id) {
    const user = getUser()
    if (!user) return
    const { error } = await supabase.from('tactics_sessions').delete().eq('id', id).eq('user_id', user.id)
    if (error) console.error('[dbStore] deleteTacticsSession:', error.message)
  }

  /**
   * SQL à exécuter dans Supabase pour créer la table checkout_sessions :
   *
   * CREATE TABLE public.checkout_sessions (
   *   id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
   *   user_id       uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL,
   *   played_at     timestamptz DEFAULT now(),
   *   questions     int NOT NULL,
   *   correct_count int NOT NULL,
   *   optimal_count int NOT NULL DEFAULT 0,
   *   best_streak   int NOT NULL DEFAULT 0,
   *   points        int NOT NULL DEFAULT 0,
   *   settings      jsonb DEFAULT '{}'::jsonb
   * );
   * ALTER TABLE public.checkout_sessions ENABLE ROW LEVEL SECURITY;
   * CREATE POLICY "Users manage own checkout_sessions"
   *   ON public.checkout_sessions FOR ALL USING (auth.uid() = user_id);
   */
  async function saveCheckoutSession({ questions, correctCount, optimalCount, bestStreak, points, settings }) {
    const user = getUser()
    if (!user) return null
    const { data, error } = await supabase.from('checkout_sessions').insert({
      user_id:       user.id,
      questions,
      correct_count: correctCount,
      optimal_count: optimalCount,
      best_streak:   bestStreak,
      points,
      settings,
    }).select().single()
    if (error) {
      console.error('[dbStore] saveCheckoutSession:', error.message)
      return null
    }
    return data
  }

  async function fetchCheckoutSessions(limit = 20) {
    const user = getUser()
    if (!user) return []
    const { data, error } = await supabase
      .from('checkout_sessions')
      .select('*')
      .eq('user_id', user.id)
      .order('played_at', { ascending: false })
      .limit(limit)
    if (error) return []
    return data
  }

  async function deleteCheckoutSession(id) {
    const user = getUser()
    if (!user) return
    const { error } = await supabase.from('checkout_sessions').delete().eq('id', id).eq('user_id', user.id)
    if (error) console.error('[dbStore] deleteCheckoutSession:', error.message)
  }

  /**
   * SQL à exécuter dans Supabase pour créer la table checkout_streak_sessions :
   *
   * CREATE TABLE public.checkout_streak_sessions (
   *   id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
   *   user_id     uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL,
   *   played_at   timestamptz DEFAULT now(),
   *   attempts    int NOT NULL,
   *   successes   int NOT NULL,
   *   best_streak int NOT NULL DEFAULT 0,
   *   points      int NOT NULL DEFAULT 0,
   *   settings    jsonb DEFAULT '{}'::jsonb
   * );
   * ALTER TABLE public.checkout_streak_sessions ENABLE ROW LEVEL SECURITY;
   * CREATE POLICY "Users manage own checkout_streak_sessions"
   *   ON public.checkout_streak_sessions FOR ALL USING (auth.uid() = user_id);
   */
  async function saveCheckoutStreakSession({ attempts, successes, bestStreak, points, settings }) {
    const user = getUser()
    if (!user) return null
    const { data, error } = await supabase.from('checkout_streak_sessions').insert({
      user_id:     user.id,
      attempts,
      successes,
      best_streak: bestStreak,
      points,
      settings,
    }).select().single()
    if (error) {
      console.error('[dbStore] saveCheckoutStreakSession:', error.message)
      return null
    }
    return data
  }

  async function fetchCheckoutStreakSessions(limit = 20) {
    const user = getUser()
    if (!user) return []
    const { data, error } = await supabase
      .from('checkout_streak_sessions')
      .select('*')
      .eq('user_id', user.id)
      .order('played_at', { ascending: false })
      .limit(limit)
    if (error) return []
    return data
  }

  async function fetchBestCheckoutStreak() {
    const user = getUser()
    if (!user) return 0
    const { data, error } = await supabase
      .from('checkout_streak_sessions')
      .select('best_streak')
      .eq('user_id', user.id)
      .order('best_streak', { ascending: false })
      .limit(1)
    if (error) return 0
    return data[0]?.best_streak ?? 0
  }

  async function deleteCheckoutStreakSession(id) {
    const user = getUser()
    if (!user) return
    const { error } = await supabase.from('checkout_streak_sessions').delete().eq('id', id).eq('user_id', user.id)
    if (error) console.error('[dbStore] deleteCheckoutStreakSession:', error.message)
  }

  /**
   * SQL à exécuter dans Supabase pour créer la table jdc_sessions (voir supabase_schema.sql).
   * `settings.parts` garde le détail de chaque partie pour le récap d'une session sauvegardée.
   */
  async function saveJdcSession({ totalScore, levelId, parts, shanghais, doublesHit, targetHits, totalDarts, durationS }) {
    const user = getUser()
    if (!user) return null
    const { data, error } = await supabase.from('jdc_sessions').insert({
      user_id:     user.id,
      total_score: totalScore,
      level:       levelId,
      shanghais,
      doubles_hit: doublesHit,
      target_hits: targetHits,
      total_darts: totalDarts,
      duration_s:  durationS,
      settings:    { parts },
    }).select().single()
    if (error) {
      console.error('[dbStore] saveJdcSession:', error.message)
      return null
    }
    return data
  }

  async function fetchJdcSessions(limit = 20) {
    const user = getUser()
    if (!user) return []
    const { data, error } = await supabase
      .from('jdc_sessions')
      .select('*')
      .eq('user_id', user.id)
      .order('played_at', { ascending: false })
      .limit(limit)
    if (error) return []
    return data
  }

  async function deleteJdcSession(id) {
    const user = getUser()
    if (!user) return
    const { error } = await supabase.from('jdc_sessions').delete().eq('id', id).eq('user_id', user.id)
    if (error) console.error('[dbStore] deleteJdcSession:', error.message)
  }

  async function fetchGameSessions(limit = 20) {
    const user = getUser()
    if (!user) return []
    const { data, error } = await supabase
      .from('game_sessions')
      .select('*')
      .eq('user_id', user.id)
      .order('played_at', { ascending: false })
      .limit(limit)
    if (error) return []
    return data
  }

  async function fetchWarmupSessions(limit = 20) {
    const user = getUser()
    if (!user) return []
    const { data, error } = await supabase
      .from('warmup_sessions')
      .select('*')
      .eq('user_id', user.id)
      .order('played_at', { ascending: false })
      .limit(limit)
    if (error) return []
    return data
  }

  async function fetchWarmupSessionsForChart() {
    const user = getUser()
    if (!user) return []
    const { data, error } = await supabase
      .from('warmup_sessions')
      .select('*')
      .eq('user_id', user.id)
      .order('played_at', { ascending: true })
    if (error) {
      console.error('[dbStore] fetchWarmupSessionsForChart:', error.message)
      return []
    }
    return data
  }

  async function fetchProfileStats() {
    const user = getUser()
    if (!user) return null

    const [
      { data: gameSessions }, { data: warmupSessions }, { data: x01Sessions }, { data: checkoutSessions }, { data: streakSessions }, { data: jdcSessions },
      { data: participations },
    ] = await Promise.all([
      supabase.from('game_sessions').select('id, played_at, best_streak, correct_count, total_questions').eq('user_id', user.id),
      supabase.from('warmup_sessions').select('played_at, total_darts, accuracy').eq('user_id', user.id),
      supabase.from('x01_sessions').select('played_at, start_score, total_darts, avg_volley, highest_finish, min_darts, settings').eq('user_id', user.id),
      supabase.from('checkout_sessions').select('played_at, questions, correct_count, optimal_count, settings').eq('user_id', user.id),
      supabase.from('checkout_streak_sessions').select('played_at, best_streak, successes, settings').eq('user_id', user.id),
      supabase.from('jdc_sessions').select('played_at, total_darts, total_score, shanghais, doubles_hit, settings').eq('user_id', user.id),
      supabase.from('tournament_participants').select('id, tournament_id').eq('user_id', user.id),
    ])

    // Winner is stored on the tournament, so fetch the tournaments of those participations
    const tournamentIds = [...new Set((participations ?? []).map(p => p.tournament_id))]
    const { data: tournaments } = tournamentIds.length
      ? await supabase.from('tournaments').select('id, status, winner_participant_id').in('id', tournamentIds)
      : { data: [] }
    const myParticipantIds = new Set((participations ?? []).map(p => p.id))
    const completedTournaments = (tournaments ?? []).filter(t => t.status === 'completed')
    const tournamentsPlayed = completedTournaments.length
    const tournamentsWon    = completedTournaments.filter(t => myParticipantIds.has(t.winner_participant_id)).length

    const warmupSessionsCount   = warmupSessions?.length ?? 0
    const x01SessionsCount      = x01Sessions?.length ?? 0
    const gameSessionsCount     = gameSessions?.length ?? 0
    const checkoutSessionsCount = checkoutSessions?.length ?? 0
    const checkoutStreakSessionsCount = streakSessions?.length ?? 0
    const jdcSessionsCount      = jdcSessions?.length ?? 0
    const totalSessions         = warmupSessionsCount + x01SessionsCount + gameSessionsCount + checkoutSessionsCount + checkoutStreakSessionsCount + jdcSessionsCount

    const warmupDarts   = warmupSessions?.reduce((s, r) => s + r.total_darts, 0) ?? 0
    const x01Darts      = x01Sessions?.reduce((s, r) => s + (r.total_darts ?? 0), 0) ?? 0
    const jdcDarts      = jdcSessions?.reduce((s, r) => s + (r.total_darts ?? 0), 0) ?? 0
    const totalDarts    = warmupDarts + x01Darts + jdcDarts

    const avgAccuracy   = warmupSessions?.length
      ? Math.round(warmupSessions.reduce((s, r) => s + Number(r.accuracy), 0) / warmupSessions.length)
      : null
    const bestAccuracy  = warmupSessions?.length
      ? Math.max(...warmupSessions.map(r => Number(r.accuracy)))
      : 0
    const bestStreak    = gameSessions?.length
      ? Math.max(...gameSessions.map(r => r.best_streak ?? 0))
      : 0
    const totalCorrect  = gameSessions?.reduce((s, r) => s + (r.correct_count ?? 0), 0) ?? 0
    const totalQuestions = gameSessions?.reduce((s, r) => s + (r.total_questions ?? 0), 0) ?? 0
    const bestGameAccuracy = gameSessions?.length
      ? Math.max(...gameSessions.map(r => r.total_questions > 0 ? Math.round(r.correct_count / r.total_questions * 100) : 0))
      : 0

    const last10        = warmupSessions?.slice(-10) ?? []
    const avg80eligible = last10.length >= 10
    const avgAccuracy10 = avg80eligible
      ? Math.round(last10.reduce((s, r) => s + Number(r.accuracy), 0) / 10)
      : 0

    // X01 performance (a volley average only counts once at least 10 darts were thrown)
    const x01Wins = x01Sessions?.filter(r => isX01Win(r.settings)).length ?? 0
    const bestX01Avg = x01Sessions?.reduce((best, r) =>
      (r.total_darts ?? 0) >= 10 ? Math.max(best, Number(r.avg_volley ?? 0)) : best, 0) ?? 0
    const bestX01Finish = x01Sessions?.reduce((best, r) => Math.max(best, r.highest_finish ?? 0), 0) ?? 0
    const hasNineDarter = x01Sessions?.some(r => r.start_score === 501 && r.min_darts > 0 && r.min_darts <= 9) ?? false

    // Checkout quiz
    const checkoutOptimalTotal = checkoutSessions?.reduce((s, r) => s + (r.optimal_count ?? 0), 0) ?? 0
    const hasPerfectCheckout   = checkoutSessions?.some(r => r.questions >= 10 && r.correct_count === r.questions) ?? false
    const hasCheckout170       = checkoutSessions?.some(r =>
      r.settings?.results?.some(q => q.score === 170 && q.correct)) ?? false

    // Checkout streak
    const bestCheckoutStreak = streakSessions?.reduce((best, r) => Math.max(best, r.best_streak ?? 0), 0) ?? 0
    const checkoutStreakWins = streakSessions?.reduce((sum, r) => sum + (r.successes ?? 0), 0) ?? 0
    const hasBigStreakCheckout = streakSessions?.some(r =>
      r.settings?.results?.some(q => q.success && q.score >= 131)) ?? false
    const hasBlindStreak = streakSessions?.some(r => r.settings?.showRoute === false && r.best_streak >= 5) ?? false
    const hasPressureStreak = streakSessions?.some(r => r.settings?.limit === 3 && r.best_streak >= 5) ?? false

    // JDC Challenge
    const bestJdcScore      = jdcSessions?.reduce((best, r) => Math.max(best, r.total_score ?? 0), 0) ?? 0
    const bestJdcShanghais  = jdcSessions?.reduce((best, r) => Math.max(best, r.shanghais ?? 0), 0) ?? 0
    const jdcShanghaisTotal = jdcSessions?.reduce((sum, r) => sum + (r.shanghais ?? 0), 0) ?? 0
    const bestJdcDoubles    = jdcSessions?.reduce((best, r) => Math.max(best, r.doubles_hit ?? 0), 0) ?? 0
    const hasJdcBull        = jdcSessions?.some(r => r.settings?.parts?.some(p => p.bullHit)) ?? false

    // Regularity
    const playedDates = [gameSessions, warmupSessions, x01Sessions, checkoutSessions, streakSessions, jdcSessions]
      .flatMap(rows => (rows ?? []).map(r => r.played_at))
      .filter(Boolean)
    const bestDaysStreak  = bestDayStreak(playedDates)
    const maxSessionsWeek = maxSessionsInWindow(playedDates, 7)

    return {
      totalSessions, warmupSessionsCount, x01SessionsCount, gameSessionsCount, checkoutSessionsCount, jdcSessionsCount,
      totalDarts, warmupDarts, x01Darts, jdcDarts,
      totalQuestions, bestGameAccuracy,
      avgAccuracy, bestAccuracy, bestStreak, totalCorrect, avgAccuracy10, avg80eligible,
      x01Wins, bestX01Avg, bestX01Finish, hasNineDarter,
      checkoutOptimalTotal, hasPerfectCheckout, hasCheckout170, checkoutStreakSessionsCount, bestCheckoutStreak,
      checkoutStreakWins, hasBigStreakCheckout, hasBlindStreak, hasPressureStreak,
      bestJdcScore, bestJdcShanghais, jdcShanghaisTotal, bestJdcDoubles, hasJdcBull,
      bestDaysStreak, maxSessionsWeek,
      tournamentsPlayed, tournamentsWon,
    }
  }

  async function deleteGameSession(id) {
    const user = getUser()
    if (!user) return
    const { error } = await supabase.from('game_sessions').delete().eq('id', id).eq('user_id', user.id)
    if (error) console.error('[dbStore] deleteGameSession:', error.message)
  }

  async function deleteWarmupSession(id) {
    const user = getUser()
    if (!user) return
    const { error } = await supabase.from('warmup_sessions').delete().eq('id', id).eq('user_id', user.id)
    if (error) console.error('[dbStore] deleteWarmupSession:', error.message)
  }

  async function deleteX01Session(id) {
    const user = getUser()
    if (!user) return
    const { error } = await supabase.from('x01_sessions').delete().eq('id', id).eq('user_id', user.id)
    if (error) console.error('[dbStore] deleteX01Session:', error.message)
  }

  async function fetchX01Sessions(limit = 20) {
    const user = getUser()
    if (!user) return []
    const { data, error } = await supabase
      .from('x01_sessions')
      .select('*, tournaments(name, format)')
      .eq('user_id', user.id)
      .order('played_at', { ascending: false })
      .limit(limit)
    if (error) return []
    return data
  }

  async function fetchGlobalStats() {
    const user = getUser()
    if (!user) return null

    const [{ data: gameSessions }, { data: warmupSessions }] = await Promise.all([
      supabase.from('game_sessions').select('correct_count, total_questions, best_streak').eq('user_id', user.id),
      supabase.from('warmup_sessions').select('total_darts, hits, accuracy').eq('user_id', user.id),
    ])

    const gameStats = gameSessions?.length
      ? {
          sessions:       gameSessions.length,
          totalCorrect:   gameSessions.reduce((s, r) => s + r.correct_count, 0),
          totalQuestions: gameSessions.reduce((s, r) => s + r.total_questions, 0),
          bestStreak:     Math.max(...gameSessions.map(r => r.best_streak ?? 0)),
        }
      : null

    const warmupStats = warmupSessions?.length
      ? {
          sessions:    warmupSessions.length,
          totalDarts:  warmupSessions.reduce((s, r) => s + r.total_darts, 0),
          totalHits:   warmupSessions.reduce((s, r) => s + r.hits, 0),
          avgAccuracy: Math.round(
            warmupSessions.reduce((s, r) => s + Number(r.accuracy), 0) / warmupSessions.length
          ),
        }
      : null

    return { gameStats, warmupStats }
  }

  // ── Tournois ────────────────────────────────────────────────────────────

  async function createTournamentRecord({ name, description, format, startScore, legsToWin, doubleElimination, doubleRoundRobin, playoffSize }) {
    const user = getUser()
    if (!user) return null
    const { data, error } = await supabase.from('tournaments').insert({
      user_id:     user.id,
      name,
      description: description || null,
      format,
      start_score: startScore,
      legs_to_win: legsToWin,
      double_elimination: doubleElimination ?? false,
      double_round_robin: doubleRoundRobin ?? false,
      playoff_size:       playoffSize ?? null,
    }).select().single()
    if (error) {
      console.error('[dbStore] createTournamentRecord:', error.message)
      return null
    }
    return data
  }

  async function createTournamentParticipants(tournamentId, participants) {
    const rows = participants.map(p => ({
      tournament_id:    tournamentId,
      seed:             p.seed ?? null,
      user_id:          p.userId ?? null,
      player_data:      p.playerData,
      linked_friend_id: p.linkedFriendId ?? null,
    }))
    const { data, error } = await supabase.from('tournament_participants').insert(rows).select()
    if (error) {
      console.error('[dbStore] createTournamentParticipants:', error.message)
      return []
    }
    return data
  }

  async function addTournamentParticipant(tournamentId, participant) {
    return createTournamentParticipants(tournamentId, [participant])
  }

  async function assignParticipantSeeds(updates) {
    const results = await Promise.all(
      updates.map(u => supabase.from('tournament_participants').update({ seed: u.seed }).eq('id', u.id))
    )
    const failed = results.find(r => r.error)
    if (failed) console.error('[dbStore] assignParticipantSeeds:', failed.error.message)
  }

  async function leaveTournament(tournamentId) {
    const user = getUser()
    if (!user) return
    const { error } = await supabase.from('tournament_participants')
      .delete().eq('tournament_id', tournamentId).eq('user_id', user.id)
    if (error) console.error('[dbStore] leaveTournament:', error.message)
  }

  async function deleteTournamentParticipant(participantId) {
    const { error } = await supabase.from('tournament_participants').delete().eq('id', participantId)
    if (error) console.error('[dbStore] deleteTournamentParticipant:', error.message)
  }

  async function deleteTournament(tournamentId) {
    const { error } = await supabase.from('tournaments').delete().eq('id', tournamentId)
    if (error) console.error('[dbStore] deleteTournament:', error.message)
    return !error
  }

  async function addTournamentHost(tournamentId, userId, role = 'host') {
    const { error } = await supabase.from('tournament_hosts').insert({ tournament_id: tournamentId, user_id: userId, role })
    if (error) console.error('[dbStore] addTournamentHost:', error.message)
  }

  async function removeTournamentHost(tournamentId, userId) {
    const { error } = await supabase.from('tournament_hosts')
      .delete().eq('tournament_id', tournamentId).eq('user_id', userId)
    if (error) console.error('[dbStore] removeTournamentHost:', error.message)
  }

  async function fetchTournamentHosts(tournamentId) {
    const { data, error } = await supabase.from('tournament_hosts').select('*').eq('tournament_id', tournamentId)
    if (error) return []
    return data
  }

  async function fetchMyParticipantTournamentIds() {
    const user = getUser()
    if (!user) return []
    const { data, error } = await supabase.from('tournament_participants').select('tournament_id').eq('user_id', user.id)
    if (error) return []
    return data.map(r => r.tournament_id)
  }

  async function findTournamentByCode(code) {
    const { data, error } = await supabase.rpc('find_tournament_by_join_code', { code })
    if (error) {
      console.error('[dbStore] findTournamentByCode:', error.message)
      return null
    }
    return data?.[0] ?? null
  }

  async function joinTournamentByCode(code) {
    const { data, error } = await supabase.rpc('join_tournament_by_code', { code })
    if (error) {
      console.error('[dbStore] joinTournamentByCode:', error.message)
      return null
    }
    return data
  }

  async function createTournamentMatches(tournamentId, matches) {
    const rows = matches.map(m => ({
      tournament_id:          tournamentId,
      round:                  m.round,
      bracket_type:           m.bracketType,
      slot_in_round:          m.slotInRound,
      player1_participant_id: m.player1ParticipantId,
      player2_participant_id: m.player2ParticipantId,
      winner_participant_id:  m.winnerParticipantId,
      status:                 m.status,
      played_at:              m.status === 'bye' ? new Date().toISOString() : null,
    }))
    const { data, error } = await supabase.from('tournament_matches').insert(rows).select()
    if (error) {
      console.error('[dbStore] createTournamentMatches:', error.message)
      return []
    }
    return data
  }

  async function updateTournamentMatchPointers(updates) {
    const results = await Promise.all(updates.map(u => {
      const { id, ...fields } = u
      return supabase.from('tournament_matches').update(fields).eq('id', id)
    }))
    const failed = results.find(r => r.error)
    if (failed) console.error('[dbStore] updateTournamentMatchPointers:', failed.error.message)
  }

  async function fetchTournaments(limit = 20) {
    const user = getUser()
    if (!user) return []
    // Pas de filtre user_id : la RLS ne renvoie déjà que les tournois où
    // l'utilisateur est hôte ou participant (auto-inscrit ou ajouté).
    const { data, error } = await supabase
      .from('tournaments')
      .select('*, tournament_participants!tournament_participants_tournament_id_fkey(count), tournament_matches(status, bracket_type, round)')
      .order('created_at', { ascending: false })
      .limit(limit)
    if (error) {
      console.error('[dbStore] fetchTournaments:', error.message)
      return []
    }
    return data
  }

  async function fetchActiveTournaments(limit = 3) {
    const user = getUser()
    if (!user) return []
    const { data, error } = await supabase
      .from('tournaments')
      .select('*')
      .eq('status', 'in_progress')
      .order('created_at', { ascending: false })
      .limit(limit)
    if (error) return []
    return data
  }

  // Played date of every session since `since`, tagged with its game mode id
  async function fetchActivity(since) {
    const user = getUser()
    if (!user) return []
    const tables = {
      game_sessions:     'score-training',
      warmup_sessions:   'warmup',
      checkout_sessions: 'checkout',
      checkout_streak_sessions: 'checkout-streak',
      jdc_sessions:      'jdc',
      x01_sessions:      'x01',
    }
    const results = await Promise.all(Object.keys(tables).map(table =>
      supabase.from(table).select('played_at').eq('user_id', user.id).gte('played_at', since)
    ))
    return Object.values(tables).flatMap((mode, i) => {
      const { data, error } = results[i]
      if (error) console.error('[dbStore] fetchActivity:', error.message)
      return (data ?? []).map(r => ({ mode, playedAt: r.played_at }))
    })
  }

  async function fetchTournamentDetail(tournamentId) {
    const [
      { data: tournament, error: tError },
      { data: hosts, error: hError },
      { data: participants, error: pError },
      { data: matches, error: mError },
    ] = await Promise.all([
      supabase.from('tournaments').select('*').eq('id', tournamentId).single(),
      supabase.from('tournament_hosts').select('*').eq('tournament_id', tournamentId),
      supabase.from('tournament_participants').select('*').eq('tournament_id', tournamentId).order('seed', { ascending: true, nullsFirst: false }),
      supabase.from('tournament_matches').select('*').eq('tournament_id', tournamentId).order('round', { ascending: true }),
    ])
    if (tError) {
      console.error('[dbStore] fetchTournamentDetail:', tError.message)
      return null
    }
    if (hError) console.error('[dbStore] fetchTournamentDetail (hosts):', hError.message)
    if (pError) console.error('[dbStore] fetchTournamentDetail (participants):', pError.message)
    if (mError) console.error('[dbStore] fetchTournamentDetail (matches):', mError.message)
    return { tournament, hosts: hosts ?? [], participants: participants ?? [], matches: matches ?? [] }
  }

  async function updateTournament(tournamentId, fields) {
    const { error } = await supabase.from('tournaments').update(fields).eq('id', tournamentId)
    if (error) console.error('[dbStore] updateTournament:', error.message)
  }

  // ── Matchs en ligne ────────────────────────────────────────────────────────

  const ONLINE_MATCH_SELECT = `
    *,
    host:host_id ( id, username, first_name ),
    guest:guest_id ( id, username, first_name )
  `

  async function createOnlineMatch({ guestId, settings, tournamentMatchId = null }) {
    const user = getUser()
    if (!user) return null
    const { data, error } = await supabase
      .from('online_matches')
      .insert({ host_id: user.id, guest_id: guestId, settings, tournament_match_id: tournamentMatchId })
      .select(ONLINE_MATCH_SELECT)
      .single()
    if (error) {
      console.error('[dbStore] createOnlineMatch:', error.message)
      return null
    }
    return data
  }

  async function fetchOnlineMatch(matchId) {
    const { data, error } = await supabase
      .from('online_matches')
      .select(ONLINE_MATCH_SELECT)
      .eq('id', matchId)
      .maybeSingle()
    if (error) console.error('[dbStore] fetchOnlineMatch:', error.message)
    return data ?? null
  }

  async function fetchOpenOnlineMatches() {
    const user = getUser()
    if (!user) return []
    // La RLS limite déjà aux matchs où l'utilisateur est hôte ou invité
    const { data, error } = await supabase
      .from('online_matches')
      .select(ONLINE_MATCH_SELECT)
      .in('status', ['invited', 'accepted', 'active'])
      .order('created_at', { ascending: false })
    if (error) {
      console.error('[dbStore] fetchOpenOnlineMatches:', error.message)
      return []
    }
    return data
  }

  // Ne fait rien si le match n'est plus dans fromStatus (déjà traité par l'autre joueur)
  async function updateOnlineMatchStatus(matchId, fromStatus, { status, winnerId = null }) {
    const { data, error } = await supabase
      .from('online_matches')
      .update({ status, ...(winnerId ? { winner_id: winnerId } : {}) })
      .eq('id', matchId)
      .eq('status', fromStatus)
      .select(ONLINE_MATCH_SELECT)
      .maybeSingle()
    if (error) console.error('[dbStore] updateOnlineMatchStatus:', error.message)
    return data ?? null
  }

  // Tournament name + round of a match, for the challenge alert
  async function fetchTournamentMatchLabel(tournamentMatchId) {
    const { data: m, error } = await supabase
      .from('tournament_matches')
      .select('tournament_id, round, bracket_type, tournaments(name)')
      .eq('id', tournamentMatchId)
      .maybeSingle()
    if (error || !m) return null
    let lastRound = m.round
    if (m.bracket_type === 'winner') {
      const { data: rounds } = await supabase
        .from('tournament_matches').select('round')
        .eq('tournament_id', m.tournament_id).eq('bracket_type', 'winner')
      lastRound = Math.max(m.round, ...(rounds ?? []).map(r => r.round))
    }
    return { name: m.tournaments?.name ?? 'Tournoi', bracketType: m.bracket_type, round: m.round, lastRound }
  }

  async function fetchOnlineMatchEvents(matchId) {
    const { data, error } = await supabase
      .from('online_match_events')
      .select('*')
      .eq('match_id', matchId)
      .order('seq', { ascending: true })
    if (error) {
      console.error('[dbStore] fetchOnlineMatchEvents:', error.message)
      return null
    }
    return data
  }

  // false si le seq est déjà pris (l'autre joueur a écrit avant) → le client resynchronise
  async function insertOnlineMatchEvent({ matchId, seq, type, payload }) {
    const user = getUser()
    if (!user) return false
    const { error } = await supabase
      .from('online_match_events')
      .insert({ match_id: matchId, seq, player_id: user.id, type, payload })
    if (error) console.error('[dbStore] insertOnlineMatchEvent:', error.message)
    return !error
  }

  // Après le bull : l'hôte désigne le premier joueur, ce qui démarre le match
  async function startOnlineMatch(matchId, starterId) {
    const { error } = await supabase.rpc('start_online_match', { p_match_id: matchId, p_starter_id: starterId })
    if (error) {
      console.error('[dbStore] startOnlineMatch:', error.message)
      return null
    }
    return fetchOnlineMatch(matchId)
  }

  async function reportLocalTournamentResult({ matchId, winnerParticipantId, player1Legs, player2Legs }) {
    const { error } = await supabase.rpc('report_local_tournament_result', {
      p_match_id:              matchId,
      p_winner_participant_id: winnerParticipantId,
      p_player1_legs:          player1Legs,
      p_player2_legs:          player2Legs,
    })
    if (error) console.error('[dbStore] reportLocalTournamentResult:', error.message)
  }

  async function fetchTournamentMatchStats(matchId) {
    const { data, error } = await supabase.rpc('get_tournament_match_stats', { p_match_id: matchId })
    if (error) {
      console.error('[dbStore] fetchTournamentMatchStats:', error.message)
      return null
    }
    return data
  }

  async function fetchTournamentPlayerSessions(tournamentId) {
    const { data, error } = await supabase.rpc('get_tournament_player_sessions', { p_tournament_id: tournamentId })
    if (error) {
      console.error('[dbStore] fetchTournamentPlayerSessions:', error.message)
      return []
    }
    return data ?? []
  }

  async function reportOnlineTournamentResult(matchId, { hostLegs, guestLegs }) {
    const { error } = await supabase.rpc('report_online_tournament_result', {
      p_online_match_id: matchId,
      p_host_legs:       hostLegs,
      p_guest_legs:      guestLegs,
    })
    if (error) console.error('[dbStore] reportOnlineTournamentResult:', error.message)
  }

  return {
    createOnlineMatch, fetchOnlineMatch, fetchOpenOnlineMatches, updateOnlineMatchStatus,
    fetchOnlineMatchEvents, insertOnlineMatchEvent, startOnlineMatch, reportOnlineTournamentResult, reportLocalTournamentResult, fetchTournamentMatchStats, fetchTournamentPlayerSessions,
    saveGameSession, saveWarmupSession, saveX01Session, saveTournamentX01Session, saveTacticsSession, saveCheckoutSession, saveCheckoutStreakSession, saveJdcSession,
    deleteGameSession, deleteWarmupSession, deleteX01Session, deleteTacticsSession, deleteCheckoutSession, deleteCheckoutStreakSession, deleteJdcSession,
    fetchGameSessions, fetchWarmupSessions, fetchWarmupSessionsForChart, fetchX01Sessions, fetchTacticsSessions, fetchCheckoutSessions, fetchCheckoutStreakSessions, fetchBestCheckoutStreak, fetchJdcSessions,
    fetchProfileStats, fetchGlobalStats,
    createTournamentRecord, createTournamentParticipants, createTournamentMatches,
    updateTournamentMatchPointers, fetchTournaments, fetchActiveTournaments, fetchTournamentDetail, fetchActivity,
    updateTournament,
    addTournamentParticipant, assignParticipantSeeds, leaveTournament, deleteTournamentParticipant, deleteTournament,
    addTournamentHost, removeTournamentHost, fetchTournamentHosts,
    fetchTournamentMatchLabel, findTournamentByCode, joinTournamentByCode, fetchMyParticipantTournamentIds,
  }
})
