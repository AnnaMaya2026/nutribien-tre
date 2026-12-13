import { describe, expect, it } from "vitest";
import { knownVitaminK, scaleVitaminK, summarizeVitaminK } from "@/lib/vitaminK";
import { averageSnapshots, buildDaySnapshot } from "@/lib/daySnapshot";

describe("Vitamine K uniquement", () => {
  it.each([null, undefined, "-", "traces", "< 5", "", " "])("conserve une donnée absente (%s)", (value) => {
    expect(knownVitaminK(value)).toBeNull();
    expect(scaleVitaminK(value, 100)).toBeNull();
  });
  it("conserve un vrai zéro", () => {
    expect(knownVitaminK("0")).toBe(0);
    expect(scaleVitaminK(0, 100)).toBe(0);
    expect(summarizeVitaminK([{ vitamin_k: 0 }])).toEqual({ total: 0, knownCount: 1, missingCount: 0, complete: true });
  });
  it("recalcule proportionnellement une valeur connue, sans donnée inventée pour un aliment", () => {
    expect(scaleVitaminK("12,4", 50)).toBe(6.2);
    expect(scaleVitaminK(12.4, null)).toBeNull();
  });
  it("additionne les seules données connues et compte les absences", () => {
    expect(summarizeVitaminK([{ vitamin_k: 12.4 }, { vitamin_k: null }, {}, { vitamin_k: 0 }]))
      .toEqual({ total: 12.4, knownCount: 2, missingCount: 2, complete: false });
  });
  it("ne transmet pas une vitamine K incomplète comme manque à Sophie", () => {
    const snapshot = buildDaySnapshot({ profile: {}, logs: [{ vitamin_k: null, calcium: 12 }], contributions: {} });
    expect(snapshot.vitaminK?.missingCount).toBe(1);
    expect(snapshot.nutrients.filter((n) => !n.reached).some((n) => n.key === "vitamin_k")).toBe(false);
    expect(snapshot.nutrients.find((n) => n.key === "calcium")?.value).toBe(12);
  });
  it("ne transforme pas un vrai zéro connu en donnée manquante", () => {
    const snapshot = buildDaySnapshot({ profile: {}, logs: [{ vitamin_k: 0 }], contributions: {} });
    expect(snapshot.nutrients.find((n) => n.key === "vitamin_k")?.reached).toBe(false);
  });
  it("ne décale pas les autres nutriments quand la vitamine K manque dans une moyenne", () => {
    const complete = buildDaySnapshot({ profile: {}, logs: [{ vitamin_k: 0, vitamin_b6: 2 }], contributions: {} });
    const partial = buildDaySnapshot({ profile: {}, logs: [{ vitamin_k: null, vitamin_b6: 4 }], contributions: {} });
    const average = averageSnapshots([complete, partial], complete);
    expect(average.nutrients.find((n) => n.key === "vitamin_b6")?.value).toBe(3);
    expect(average.nutrients.some((n) => n.key === "vitamin_k")).toBe(false);
    expect(average.vitaminK?.complete).toBe(false);
  });
});