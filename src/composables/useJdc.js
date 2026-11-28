import { ref, computed } from "vue";
import {
  JDC_PARTS,
  JDC_STEPS,
  JDC_STEP_STARTS,
  JDC_TOTAL_DARTS,
  JDC_SHANGHAI_BONUS,
  scoreDart,
  shanghaiTypes,
  isShanghai,
  jdcLevel,
  jdcNextLevel,
} from "../data/jdc.js";

const MISS = { type: "miss", sector: null, pts: 0, label: "Miss" };
const RECENT_COUNT = 5;
const RING_LETTERS = { single: "S", double: "D", triple: "T" };

// "T10" for a dart on the volley number, null for any other dart
const dartCode = (d) => (d.hit ? `${RING_LETTERS[d.type]}${d.sector}` : null);

export function useJdc() {
  // Every dart thrown, in order: { type, sector, pts, label, step, hit, points }
  const darts = ref([]);
  const startedAt = Date.now();
  const endedAt = ref(null);

  const gameOver = computed(() => darts.value.length >= JDC_TOTAL_DARTS);

  const stepIndex = computed(() => {
    if (gameOver.value) return JDC_STEPS.length - 1;
    const thrown = darts.value.length;
    return JDC_STEPS.findIndex((step, i) => thrown < JDC_STEP_STARTS[i] + step.darts);
  });

  const currentStep = computed(() => JDC_STEPS[stepIndex.value]);

  // Result of every step: its darts, its points (Shanghai bonus included), whether it is complete
  const stepResults = computed(() => JDC_STEPS.map((step, i) => {
    const stepDarts = darts.value.filter((d) => d.step === i);
    const shanghai = step.kind === "shanghai" && isShanghai(stepDarts, step.number);
    const points = stepDarts.reduce((sum, d) => sum + d.points, 0) + (shanghai ? JDC_SHANGHAI_BONUS : 0);
    return { step, darts: stepDarts, points, shanghai, done: stepDarts.length === step.darts };
  }));

  const parts = computed(() => JDC_PARTS.map((part) => {
    const results = stepResults.value.filter((r) => r.step.part === part.id);
    const thrown = results.flatMap((r) => r.darts);
    return {
      id: part.id,
      title: part.title,
      score: results.reduce((sum, r) => sum + r.points, 0),
      darts: thrown.length,
      hits: thrown.filter((d) => d.hit).length,
      shanghais: results.filter((r) => r.shanghai).length,
      doublesHit: results.filter((r) => r.step.kind === "doubles" && r.points > 0).length,
      doublesThrown: results.filter((r) => r.step.kind === "doubles" && r.done).length,
      bullHit: results.some((r) => r.step.kind === "bull" && r.points > 0),
      // Compact per-target detail, saved with the session for the part detail screen
      steps: results.map((r) => (r.step.kind === "shanghai"
        ? { number: r.step.number, darts: r.darts.map(dartCode), points: r.points, shanghai: r.shanghai }
        : { number: r.step.number, hit: r.points > 0, points: r.points })),
    };
  }));

  const totalScore = computed(() => parts.value.reduce((sum, p) => sum + p.score, 0));
  const level = computed(() => jdcLevel(totalScore.value));
  const nextLevel = computed(() => jdcNextLevel(totalScore.value));
  const shanghais = computed(() => parts.value.reduce((sum, p) => sum + p.shanghais, 0));
  const doublesHit = computed(() => parts.value.reduce((sum, p) => sum + p.doublesHit, 0));
  const doublesThrown = computed(() => parts.value.reduce((sum, p) => sum + p.doublesThrown, 0));
  const targetHits = computed(() => darts.value.filter((d) => d.hit).length);

  const durationMs = computed(() => (endedAt.value ?? Date.now()) - startedAt);

  const summary = computed(() => ({
    totalScore: totalScore.value,
    levelId: level.value.id,
    parts: parts.value,
    shanghais: shanghais.value,
    doublesHit: doublesHit.value,
    doublesThrown: doublesThrown.value,
    targetHits: targetHits.value,
    totalDarts: darts.value.length,
  }));

  function dartsOfStep(index) {
    return stepResults.value[index].darts;
  }

  // Which of single / double / triple the volley on this step already has
  function trackerAt(index) {
    const step = JDC_STEPS[index];
    return step.kind === "shanghai" ? shanghaiTypes(dartsOfStep(index), step.number) : null;
  }

  // Darts shown in the pad slots: the current volley, or the doubles of the current group of
  // three (the slots empty again once three doubles are thrown)
  function padDartsAt(index) {
    if (JDC_STEPS[index].kind === "shanghai") return dartsOfStep(index);
    const partDarts = darts.value.filter((d) => JDC_STEPS[d.step].part === JDC_STEPS[index].part && d.step <= index);
    return partDarts.slice(partDarts.length - (partDarts.length % 3));
  }

  // Steps finished before `index` in the same part, newest first
  function recentBefore(index) {
    const { part } = JDC_STEPS[index];
    return stepResults.value
      .filter((r, i) => i < index && r.step.part === part && r.done)
      .reverse()
      .slice(0, RECENT_COUNT)
      .map((r) => ({
        key: `${r.step.part}-${r.step.position}`,
        label: r.step.kind === "shanghai" ? `Volée ${r.step.position}` : r.step.kind === "bull" ? "Bull" : `D${r.step.number}`,
        points: r.points,
        shanghai: r.shanghai,
      }));
  }

  function recordDart(dart) {
    if (gameOver.value) return;
    const step = stepIndex.value;
    darts.value.push({ ...dart, step, ...scoreDart(JDC_STEPS[step], dart) });
    if (gameOver.value) endedAt.value = Date.now();
  }

  const recordMiss = () => recordDart(MISS);

  function undoLast() {
    if (!darts.value.length) return;
    darts.value.pop();
    endedAt.value = null;
  }

  return {
    darts, gameOver, stepIndex, currentStep, stepResults,
    parts, totalScore, level, nextLevel, shanghais, doublesHit, doublesThrown, targetHits, durationMs, summary,
    dartsOfStep, trackerAt, padDartsAt, recentBefore,
    recordDart, recordMiss, undoLast,
  };
}
