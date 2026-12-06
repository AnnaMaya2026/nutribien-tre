import { describe, expect, it } from "vitest";
import { parseRecipeFile, RECIPE_FILE_FORMAT } from "@/lib/recipeImport";
import { rankCiqual } from "../../supabase/functions/_shared/ciqualMatch";

const valid = () => ({
  format: RECIPE_FILE_FORMAT,
  serie: "Semaine 49",
  ingredients: [
    { cle: "poulet", nom: "Blanc de poulet", recherche_ciqual: "poulet filet cru" },
    { cle: "riz", nom: "Riz basmati" },
  ],
  recettes: [
    {
      id: "r1",
      nom: "Poulet rôti et riz",
      frigo_jours: 3,
      congelation: "oui",
      portions: [
        { libelle: "Anna", ingredients: [{ cle: "poulet", grammes: 120 }, { cle: "riz", grammes: 50 }] },
        { libelle: "Jacques", ingredients: [{ cle: "poulet", grammes: 150 }, { cle: "riz", grammes: 70 }] },
      ],
    },
  ],
});
const parse = (o: unknown) => parseRecipeFile(JSON.stringify(o));

describe("Mes recettes : lecture du fichier", () => {
  it("accepte un fichier valide et complète la recherche CIQUAL par le nom", () => {
    const r = parse(valid());
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.data.recettes[0].portions).toHaveLength(2);
    expect(r.data.ingredients[1].recherche_ciqual).toBe("Riz basmati");
  });
  it("refuse un fichier qui n'est pas du JSON ou n'a pas le bon format", () => {
    expect(parseRecipeFile("pas du json").ok).toBe(false);
    const wrong = parse({ ...valid(), format: "autre" });
    expect(wrong.ok).toBe(false);
    if ("error" in wrong) expect(wrong.error).toContain(RECIPE_FILE_FORMAT);
    expect(parse({ ...valid(), format: undefined }).ok).toBe(false);
  });
  it("refuse un ingrédient absent de la liste, une quantité invalide ou un doublon", () => {
    const unknown = valid();
    unknown.recettes[0].portions[0].ingredients.push({ cle: "brocoli", grammes: 100 });
    expect(parse(unknown).ok).toBe(false);

    const negative = valid();
    negative.recettes[0].portions[0].ingredients[0].grammes = -5;
    expect(parse(negative).ok).toBe(false);

    const text = valid() as any;
    text.recettes[0].portions[0].ingredients[0].grammes = "120";
    expect(parse(text).ok).toBe(false);

    const dupIngredient = valid();
    dupIngredient.ingredients.push({ cle: "riz", nom: "Riz" } as any);
    expect(parse(dupIngredient).ok).toBe(false);

    const dupPortion = valid();
    dupPortion.recettes[0].portions[1].libelle = "Anna";
    expect(parse(dupPortion).ok).toBe(false);
  });
  it("refuse un fichier sans recette", () => {
    expect(parse({ ...valid(), recettes: [] }).ok).toBe(false);
  });
});

describe("Mes recettes : classement des aliments CIQUAL", () => {
  const ROWS = [
    { id: 1, nom: "Riz basmati, cuit", groupe: "produits céréaliers", calories_100g: 140 },
    { id: 2, nom: "Riz basmati, cru", groupe: "produits céréaliers", calories_100g: 355 },
    { id: 3, nom: "Galette de riz soufflé", groupe: "produits céréaliers", calories_100g: 390 },
    { id: 4, nom: "Eau minérale", groupe: "boissons", calories_100g: 0 },
  ];
  const sb = {
    rpc: async (_fn: string, { search_term }: { search_term: string }) => ({
      data: ROWS.filter((r) => r.nom.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").includes(search_term)),
      error: null,
    }),
    from: () => ({ select: () => ({ eq: () => ({ limit: async () => ({ data: [] }) }) }) }),
  };
  it("propose d'abord le riz cru (poids de liste de courses), comme le moteur commun", async () => {
    const ranked = await rankCiqual(sb, "riz basmati", { ingredientsBruts: true }, { keepZeroKcal: true });
    expect(ranked[0].row.id).toBe(2);
    expect(ranked.map((c) => c.row.id)).not.toContain(4);
  });
  it("garde les aliments à 0 kcal dans la liste de choix", async () => {
    const ranked = await rankCiqual(sb, "eau", { ingredientsBruts: true }, { keepZeroKcal: true });
    expect(ranked.map((c) => c.row.id)).toContain(4);
  });
});
