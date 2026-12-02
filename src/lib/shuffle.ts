/** Deterministic shuffle: same seed → same order, so the list only reshuffles when the seed changes. */
export function seededShuffle<T>(items: readonly T[], seed: string): T[] {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  const rand = () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

/** Jobs reshuffle every 3 hours; jobs posted in the last 24h always stay on top. */
export function liveOrder<T extends { created_at: string }>(jobs: readonly T[], now = Date.now()): T[] {
  const slot = Math.floor(now / (3 * 3_600_000));
  const fresh = jobs.filter((j) => now - new Date(j.created_at).getTime() < 86_400_000);
  const rest = jobs.filter((j) => now - new Date(j.created_at).getTime() >= 86_400_000);
  return [...fresh, ...seededShuffle(rest, String(slot))];
}
