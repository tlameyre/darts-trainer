import { ref, computed, toValue } from "vue";
import { CHECKOUT_SCORES, getCheckout, allRoutes, bracketOf, bracketPoints, isDoubleOut } from "./useCheckouts.js";

const DARTS_PER_VISIT = 3;
// Time left on screen so the player sees the third dart / the verdict before the game moves on
const VISIT_PAUSE_MS = 600;
const RESULT_PAUSE_MS = 1600;
const BUST_PAUSE_MS = 900;

/**
 * État d'une session du mode Checkout Streak : enchaîner un maximum de checkouts d'affilée.
 *
 * @param {{
 *   limit?: number,                     // fléchettes par checkout (multiple de 3) ou Infinity
 *   brackets: Array<[number, number]>,  // tranches de checkout retenues
 *   order?: 'progression' | 'random',
 *   count?: number,                     // nombre de checkouts à jouer ou Infinity
 *   zen?: boolean,                      // bust : seule la fléchette compte pour rien (sinon volée perdue comme en 501)
 *   bestEver?: number | Ref<number>,    // record de série déjà enregistré
 * }} settings
 */
export function useCheckoutStreak({ limit = 9, brackets, order = "random", count = Infinity, zen = false, bestEver = 0 }) {
  const pools = [...brackets]
    .sort((a, b) => a[0] - b[0])
    .map(([min, max]) => CHECKOUT_SCORES.filter((s) => s >= min && s <= max))
    .filter((pool) => pool.length);
  const finiteLimit = Number.isFinite(limit);

  const target = ref(null);
  const remaining = ref(0);
  const visitDarts = ref([]);
  const visit = ref(1);
  const thrown = ref(0);
  const bracketIndex = ref(0);
  const phase = ref("playing"); // 'playing' | 'visit' (pause after a full visit) | 'bust' | 'result'
  const lastResult = ref(null);
  const gameOver = ref(false);

  const streak = ref(0);
  const bestStreak = ref(0);
  const points = ref(0);
  const results = ref([]); // { score, success, darts, dartsUsed, points }
  let targetDarts = [];
  let visitStart = 0;
  let bustUndo = null; // state before the bust, while it is on screen
  let timer = null;

  const dartsLeft = computed(() => (finiteLimit ? limit - thrown.value : Infinity));
  const visitsTotal = finiteLimit ? limit / DARTS_PER_VISIT : Infinity;
  const locked = computed(() => phase.value !== "playing");
  const bust = computed(() => phase.value === "bust");
  const record = computed(() => Math.max(toValue(bestEver), bestStreak.value));
  // Follows the score left: the shortest finish within the visit's darts, else the setup route
  const route = computed(() => {
    const dartsInVisit = phase.value === "visit" ? DARTS_PER_VISIT : DARTS_PER_VISIT - visitDarts.value.length;
    const finish = allRoutes(remaining.value)
      .filter((r) => r.length <= dartsInVisit)
      .sort((a, b) => a.length - b.length)[0];
    return finish ?? getCheckout(remaining.value)?.primary ?? [];
  });
  const bracket = computed(() => bracketOf(target.value));
  const progress = computed(() => ({ index: results.value.length + 1, total: count }));
  const sessionStats = computed(() => ({
    attempts: results.value.length,
    successes: results.value.filter((r) => r.success).length,
    bestStreak: bestStreak.value,
    points: points.value,
  }));

  function schedule(fn, ms) {
    clearTimeout(timer);
    timer = setTimeout(fn, ms);
  }

  function pickScore() {
    const pool = order === "progression"
      ? pools[bracketIndex.value]
      : pools[Math.floor(Math.random() * pools.length)];
    let score;
    do {
      score = pool[Math.floor(Math.random() * pool.length)];
    } while (score === target.value && pool.length > 1);
    return score;
  }

  function startTarget() {
    target.value = pickScore();
    remaining.value = target.value;
    visitStart = target.value;
    visitDarts.value = [];
    visit.value = 1;
    thrown.value = 0;
    targetDarts = [];
    lastResult.value = null;
    phase.value = "playing";
  }

  function advance() {
    if (order === "progression") {
      const step = lastResult.value.success ? 1 : -1;
      bracketIndex.value = Math.min(Math.max(bracketIndex.value + step, 0), pools.length - 1);
    }
    if (results.value.length >= count) {
      gameOver.value = true;
      return;
    }
    startTarget();
  }

  function finishTarget(success) {
    const earned = success ? bracketPoints(target.value) : 0;
    streak.value = success ? streak.value + 1 : 0;
    bestStreak.value = Math.max(bestStreak.value, streak.value);
    points.value += earned;
    results.value.push({ score: target.value, success, darts: [...targetDarts], dartsUsed: thrown.value, points: earned });
    lastResult.value = { success, points: earned };
    phase.value = "result";
    schedule(advance, RESULT_PAUSE_MS);
  }

  function startVisit() {
    visitStart = remaining.value;
    visitDarts.value = [];
    visit.value += 1;
    phase.value = "playing";
  }

  function endVisit(pause = true) {
    if (finiteLimit && thrown.value >= limit) {
      finishTarget(false);
      return;
    }
    if (!pause) {
      startVisit();
      return;
    }
    phase.value = "visit";
    schedule(startVisit, VISIT_PAUSE_MS);
  }

  // Like 501: back to the score before the visit and its remaining darts are lost.
  // Zen: only the offending dart is void, the visit goes on from the same score.
  function triggerBust(input) {
    const dart = { ...input, bust: true };
    targetDarts.push(dart);
    bustUndo = { darts: visitDarts.value, remaining: remaining.value, thrown: thrown.value };
    thrown.value += 1;
    if (zen) {
      visitDarts.value = [...visitDarts.value, dart];
    } else {
      thrown.value += DARTS_PER_VISIT - visitDarts.value.length - 1;
      remaining.value = visitStart;
      visitDarts.value = [];
    }
    phase.value = "bust";
    schedule(() => {
      bustUndo = null;
      if (!zen || visitDarts.value.length === DARTS_PER_VISIT) endVisit(false);
      else phase.value = "playing";
    }, BUST_PAUSE_MS);
  }

  function pushDart(dart) {
    if (locked.value || gameOver.value) return;
    const left = remaining.value - dart.pts;
    const finished = left === 0 && isDoubleOut(dart);
    // Bust: below 2, or 0 without a double
    if (!finished && left <= 1) {
      triggerBust(dart);
      return;
    }
    visitDarts.value = [...visitDarts.value, dart];
    targetDarts.push(dart);
    thrown.value += 1;

    if (finished) {
      remaining.value = 0;
      finishTarget(true);
      return;
    }
    remaining.value = left;
    if (visitDarts.value.length === DARTS_PER_VISIT) endVisit();
  }

  function undo() {
    if (phase.value === "bust") {
      clearTimeout(timer);
      targetDarts.pop();
      visitDarts.value = bustUndo.darts;
      remaining.value = bustUndo.remaining;
      thrown.value = bustUndo.thrown;
      bustUndo = null;
      phase.value = "playing";
      return;
    }
    if (locked.value || !visitDarts.value.length) return;
    const dart = visitDarts.value[visitDarts.value.length - 1];
    visitDarts.value = visitDarts.value.slice(0, -1);
    targetDarts.pop();
    thrown.value -= 1;
    if (!dart.bust) remaining.value += dart.pts;
  }

  function endSession() {
    clearTimeout(timer);
    gameOver.value = true;
  }

  const cleanup = () => clearTimeout(timer);

  startTarget();

  return {
    target,
    remaining,
    visitDarts,
    visit,
    visitsTotal,
    thrown,
    dartsLeft,
    limit,
    locked,
    bust,
    streak,
    bestStreak,
    record,
    points,
    results,
    lastResult,
    gameOver,
    route,
    bracket,
    progress,
    sessionStats,
    pushDart,
    undo,
    endSession,
    cleanup,
  };
}
