/** CIQUAL: only an explicit numeric value is known; markers never mean zero. */
export function knownVitaminK(value: unknown): number | null {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value !== "string" || !/^\d+([.,]\d+)?$/.test(value.trim())) return null;
  return Number(value.trim().replace(",", "."));
}

export function scaleVitaminK(value: unknown, grams: number | null | undefined): number | null {
  const known = knownVitaminK(value);
  if (known === null || grams == null || !Number.isFinite(grams)) return null;
  return Math.round(known * grams / 100 * 10) / 10;
}

export function summarizeVitaminK(logs: readonly { vitamin_k?: unknown }[]) {
  let total = 0;
  let knownCount = 0;
  for (const log of logs) {
    const value = knownVitaminK(log.vitamin_k);
    if (value === null) continue;
    total += value;
    knownCount += 1;
  }
  return { total, knownCount, missingCount: logs.length - knownCount, complete: knownCount === logs.length };
}