// « Mes recettes » : lecture du fichier batch-cooking et classement des
// résultats de recherche CIQUAL. Aucune valeur nutritionnelle n'est produite ici.
import { scoreCandidate } from "../../supabase/functions/_shared/ciqualMatch.ts";

export const RECIPE_FILE_FORMAT = "batch-cooking-nutrimeno";
/** Nombre de résultats CIQUAL proposés pour chaque ingrédient à associer. */
export const CIQUAL_RESULTS_SHOWN = 5;

export interface ImportedIngredient {
  cle: string;
  nom: string;
  recherche_ciqual: string;
}
export interface ImportedPortion {
  libelle: string;
  ingredients: { cle: string; grammes: number }[];
}
export interface ImportedRecipe {
  id: string;
  nom: string;
  frigo_jours: number | null;
  congelation: string | null;
  portions: ImportedPortion[];
}
export interface ImportedFile {
  serie: string | null;
  ingredients: ImportedIngredient[];
  recettes: ImportedRecipe[];
}

export type ParseResult = { ok: true; data: ImportedFile } | { ok: false; error: string };

const isText = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;

/** Lit et vérifie le fichier ; tout écart est refusé avec un message clair. */
export function parseRecipeFile(text: string): ParseResult {
  let raw: any;
  try {
    raw = JSON.parse(text);
  } catch {
    return { ok: false, error: "Ce fichier n'est pas un fichier JSON lisible." };
  }
  if (!raw || typeof raw !== "object" || raw.format !== RECIPE_FILE_FORMAT) {
    return {
      ok: false,
      error: `Ce fichier n'est pas un export de recettes NutriMéno (format attendu : « ${RECIPE_FILE_FORMAT} »).`,
    };
  }
  if (!Array.isArray(raw.ingredients) || !Array.isArray(raw.recettes) || raw.recettes.length === 0) {
    return { ok: false, error: "Le fichier ne contient pas de liste d'ingrédients et de recettes." };
  }

  const ingredients: ImportedIngredient[] = [];
  const keys = new Set<string>();
  for (const [i, ing] of raw.ingredients.entries()) {
    if (!isText(ing?.cle) || !isText(ing?.nom)) {
      return { ok: false, error: `L'ingrédient n° ${i + 1} n'a pas de clé ou de nom.` };
    }
    const cle = ing.cle.trim();
    if (keys.has(cle)) return { ok: false, error: `L'ingrédient « ${cle} » est déclaré deux fois.` };
    keys.add(cle);
    ingredients.push({
      cle,
      nom: ing.nom.trim(),
      recherche_ciqual: isText(ing.recherche_ciqual) ? ing.recherche_ciqual.trim() : ing.nom.trim(),
    });
  }

  const recettes: ImportedRecipe[] = [];
  const recipeIds = new Set<string>();
  for (const [i, r] of raw.recettes.entries()) {
    if (!isText(r?.id) || !isText(r?.nom)) {
      return { ok: false, error: `La recette n° ${i + 1} n'a pas d'identifiant ou de nom.` };
    }
    const id = r.id.trim();
    if (recipeIds.has(id)) return { ok: false, error: `La recette « ${id} » apparaît deux fois.` };
    recipeIds.add(id);
    if (!Array.isArray(r.portions) || r.portions.length === 0) {
      return { ok: false, error: `La recette « ${r.nom} » n'a aucune portion.` };
    }
    const labels = new Set<string>();
    const portions: ImportedPortion[] = [];
    for (const p of r.portions) {
      if (!isText(p?.libelle)) return { ok: false, error: `Une portion de « ${r.nom} » n'a pas de libellé.` };
      const libelle = p.libelle.trim();
      if (labels.has(libelle)) return { ok: false, error: `La portion « ${libelle} » apparaît deux fois dans « ${r.nom} ».` };
      labels.add(libelle);
      if (!Array.isArray(p.ingredients)) {
        return { ok: false, error: `La portion « ${libelle} » de « ${r.nom} » n'a pas de liste d'ingrédients.` };
      }
      const items: ImportedPortion["ingredients"] = [];
      for (const it of p.ingredients) {
        if (!isText(it?.cle) || !keys.has(it.cle.trim())) {
          return { ok: false, error: `« ${r.nom} » (${libelle}) utilise l'ingrédient « ${it?.cle ?? "?"} », absent de la liste des ingrédients.` };
        }
        const g = it.grammes;
        if (typeof g !== "number" || !Number.isFinite(g) || g < 0) {
          return { ok: false, error: `Quantité invalide pour « ${it.cle} » dans « ${r.nom} » (${libelle}).` };
        }
        items.push({ cle: it.cle.trim(), grammes: g });
      }
      portions.push({ libelle, ingredients: items });
    }
    const fj = r.frigo_jours;
    recettes.push({
      id,
      nom: r.nom.trim(),
      frigo_jours: typeof fj === "number" && Number.isInteger(fj) && fj >= 0 ? fj : null,
      congelation: isText(r.congelation) ? r.congelation.trim() : null,
      portions,
    });
  }

  return { ok: true, data: { serie: isText(raw.serie) ? raw.serie.trim() : null, ingredients, recettes } };
}

const STOP_WORDS = new Set(["de", "du", "des", "la", "le", "les", "l", "d", "et", "en", "a", "au", "aux", "un", "une", "ou", "sans", "avec"]);

/** Minuscules, sans accents ni ligatures. */
export function foldText(s: string): string {
  return s
    .replace(/œ/gi, "oe")
    .replace(/æ/gi, "ae")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

/** Mots significatifs d'une recherche (sans les petits mots de liaison). */
export function searchWords(query: string): string[] {
  const words = foldText(query).split(/[^a-z0-9]+/).filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
  return [...new Set(words)];
}

export interface CiqualSearchRow {
  id: number;
  nom: string | null;
  groupe: string | null;
  calories_100g: number | null;
}

/**
 * Classe les lignes CIQUAL : d'abord les noms qui contiennent tous les mots,
 * puis le plus de mots, puis la note du moteur commun, puis le nom le plus court.
 */
export function rankCiqualResults<T extends CiqualSearchRow>(query: string, rows: T[], limit = CIQUAL_RESULTS_SHOWN): T[] {
  const words = searchWords(query);
  if (words.length === 0) return [];
  const seen = new Set<number>();
  const scored = [] as { row: T; matched: number; score: number; len: number }[];
  for (const row of rows) {
    if (seen.has(row.id) || !row.nom) continue;
    seen.add(row.id);
    const tokens = foldText(row.nom).split(/[^a-z0-9]+/).filter(Boolean);
    const matched = words.filter((w) => tokens.some((t) => t.startsWith(w))).length;
    if (matched === 0) continue;
    scored.push({ row, matched, score: scoreCandidate(query, row.nom, row.groupe || ""), len: row.nom.length });
  }
  scored.sort((a, b) => {
    const aAll = a.matched === words.length ? 1 : 0;
    const bAll = b.matched === words.length ? 1 : 0;
    if (aAll !== bAll) return bAll - aAll;
    if (a.matched !== b.matched) return b.matched - a.matched;
    if (a.score !== b.score) return b.score - a.score;
    return a.len - b.len;
  });
  return scored.slice(0, limit).map((s) => s.row);
}
