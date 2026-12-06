import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { rankCiqual } from "../../supabase/functions/_shared/ciqualMatch.ts";
import {
  CIQUAL_RESULTS_SHOWN,
  searchWords,
  type CiqualSearchRow,
  type ImportedFile,
} from "@/lib/recipeImport";

export interface IngredientMapping {
  ingredient_key: string;
  ciqual_food_id: number | null;
  search_label: string | null;
  ignored: boolean;
}

export interface SavedRecipe {
  id: string;
  name: string;
  fridge_days: number | null;
  freezing: string | null;
  recipe_portions: { id: string; label: string }[];
}

/** Correspondances déjà enregistrées par l'utilisatrice pour ces clés. */
export function useIngredientMappings(keys: string[]) {
  const { user } = useAuth();
  const sorted = [...keys].sort();
  return useQuery({
    queryKey: ["ingredient_mappings", user?.id, sorted],
    enabled: !!user && sorted.length > 0,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("ingredient_mappings")
        .select("ingredient_key, ciqual_food_id, search_label, ignored")
        .eq("user_id", user!.id)
        .in("ingredient_key", sorted);
      if (error) throw error;
      return (data ?? []) as IngredientMapping[];
    },
  });
}

export function useSaveIngredientMapping() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (m: IngredientMapping) => {
      const { error } = await supabase
        .from("ingredient_mappings")
        .upsert({ user_id: user!.id, ...m }, { onConflict: "user_id,ingredient_key" });
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["ingredient_mappings"] }),
  });
}

/**
 * 5 meilleurs aliments CIQUAL pour une recherche, classés par le moteur unique
 * de reconnaissance. Les quantités d'une recette de batch cooking sont des
 * poids crus (liste de courses) : un féculent sans précision est proposé cru.
 */
export function useCiqualSearch(query: string) {
  const q = query.trim();
  return useQuery({
    queryKey: ["ciqual_search_top", q.toLowerCase()],
    enabled: searchWords(q).length > 0,
    staleTime: 5 * 60_000,
    queryFn: async () => {
      const ranked = await rankCiqual(supabase, q, { ingredientsBruts: true }, { keepZeroKcal: true });
      return ranked.slice(0, CIQUAL_RESULTS_SHOWN).map((c) => c.row as CiqualSearchRow);
    },
  });
}

export function useSavedRecipes() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["recipes", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("recipes")
        .select("id, name, fridge_days, freezing, recipe_portions(id, label)")
        .eq("user_id", user!.id)
        .order("name");
      if (error) throw error;
      return (data ?? []) as SavedRecipe[];
    },
  });
}

/**
 * Enregistre les recettes du fichier : mise à jour par identifiant externe,
 * anciennes portions supprimées (leurs ingrédients suivent), puis recréées.
 * Les colonnes nutritionnelles restent vides (calcul à l'étape suivante).
 */
export function useSaveImportedRecipes() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (file: ImportedFile) => {
      const userId = user!.id;
      const names = new Map(file.ingredients.map((i) => [i.cle, i.nom]));
      for (const r of file.recettes) {
        const { data: recipe, error: e1 } = await supabase
          .from("recipes")
          .upsert(
            { user_id: userId, external_id: r.id, name: r.nom, fridge_days: r.frigo_jours, freezing: r.congelation },
            { onConflict: "user_id,external_id" },
          )
          .select("id")
          .single();
        if (e1) throw e1;

        const { error: e2 } = await supabase.from("recipe_portions").delete().eq("recipe_id", recipe.id);
        if (e2) throw e2;

        const { data: portions, error: e3 } = await supabase
          .from("recipe_portions")
          .insert(r.portions.map((p) => ({ recipe_id: recipe.id, user_id: userId, label: p.libelle })))
          .select("id, label");
        if (e3) throw e3;

        const byLabel = new Map(portions.map((p) => [p.label, p.id]));
        const rows = r.portions.flatMap((p) =>
          p.ingredients.map((it) => ({
            portion_id: byLabel.get(p.libelle)!,
            user_id: userId,
            ingredient_key: it.cle,
            ingredient_name: names.get(it.cle) ?? it.cle,
            grams: it.grammes,
          })),
        );
        if (rows.length > 0) {
          const { error: e4 } = await supabase.from("recipe_ingredients").insert(rows);
          if (e4) throw e4;
        }
      }
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["recipes"] }),
  });
}
