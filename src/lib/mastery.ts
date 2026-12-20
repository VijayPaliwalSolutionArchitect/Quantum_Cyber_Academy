/**
 * Learning Engine: Skill Graph Cycle Detection + Bayesian Knowledge Tracing (BKT-lite)
 * + Forgetting Curve Decay + Adaptive Item Picker (LRN-01..04).
 */
export function hasSkillGraphCycle(
  edges: Array<{ fromCode: string; toCode: string }>
): boolean {
  const adj = new Map<string, string[]>();
  const nodes = new Set<string>();
  for (const e of edges) {
    nodes.add(e.fromCode);
    nodes.add(e.toCode);
    const list = adj.get(e.fromCode) ?? [];
    list.push(e.toCode);
    adj.set(e.fromCode, list);
  }

  const state = new Map<string, number>(); // 0=unvisited, 1=visiting, 2=done
  const dfs = (u: string): boolean => {
    state.set(u, 1);
    for (const v of adj.get(u) ?? []) {
      const s = state.get(v) ?? 0;
      if (s === 1) return true;
      if (s === 0 && dfs(v)) return true;
    }
    state.set(u, 2);
    return false;
  };

  for (const n of nodes) {
    if ((state.get(n) ?? 0) === 0 && dfs(n)) return true;
  }
  return false;
}

/**
 * Simplified BKT posterior update for learner mastery probability P(L).
 */
export function updateBktMastery(params: {
  prior: number;
  correct: boolean;
  pLearn?: number;
  pSlip?: number;
  pGuess?: number;
}): number {
  const pL = Math.max(0.01, Math.min(0.99, params.prior));
  const pT = params.pLearn ?? 0.15;
  const pS = params.pSlip ?? 0.1;
  const pG = params.pGuess ?? 0.25;

  let posterior: number;
  if (params.correct) {
    const num = pL * (1 - pS);
    const den = num + (1 - pL) * pG;
    posterior = num / den;
  } else {
    const num = pL * pS;
    const den = num + (1 - pL) * (1 - pG);
    posterior = num / den;
  }

  const next = posterior + (1 - posterior) * pT;
  return Number(Math.max(0.01, Math.min(0.99, next)).toFixed(4));
}

export function applyForgettingDecay(prob: number, daysSinceLastSeen: number, halfLifeDays = 21): number {
  if (daysSinceLastSeen <= 0) return prob;
  const factor = Math.pow(0.5, daysSinceLastSeen / halfLifeDays);
  return Number((prob * (0.4 + 0.6 * factor)).toFixed(4));
}
