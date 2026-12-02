import { useEffect, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCiqualSearch, useSaveIngredientMapping, type IngredientMapping } from "@/hooks/useMyRecipes";
import type { ImportedIngredient } from "@/lib/recipeImport";

interface Props {
  ingredient: ImportedIngredient;
  mapping: IngredientMapping | undefined;
}

/** Un ingrédient du fichier à associer à un aliment CIQUAL, ou à ignorer. */
export default function IngredientMappingRow({ ingredient, mapping }: Props) {
  const [search, setSearch] = useState(ingredient.recherche_ciqual);
  const [debounced, setDebounced] = useState(ingredient.recherche_ciqual);
  const [editing, setEditing] = useState(false);
  const [chosenName, setChosenName] = useState<string | null>(null);
  const save = useSaveIngredientMapping();
  const done = !!mapping && !editing;

  useEffect(() => {
    const t = setTimeout(() => setDebounced(search), 400);
    return () => clearTimeout(t);
  }, [search]);

  const results = useCiqualSearch(done ? "" : debounced);

  const choose = async (m: Omit<IngredientMapping, "ingredient_key" | "search_label">, name: string | null) => {
    try {
      await save.mutateAsync({ ingredient_key: ingredient.cle, search_label: search.trim() || null, ...m });
      setChosenName(name);
      setEditing(false);
    } catch {
      toast.error("Le choix n'a pas pu être enregistré. Réessaie.");
    }
  };

  if (done) {
    return (
      <li className="rounded-xl border border-border bg-card p-3 flex items-center gap-3">
        <Check className="w-5 h-5 text-primary shrink-0" aria-hidden />
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-foreground">{ingredient.nom}</p>
          <p className="text-[15px] text-muted-foreground">
            {mapping.ignored ? "Ignoré" : `Associé à ${chosenName ?? `l'aliment CIQUAL n° ${mapping.ciqual_food_id}`}`}
          </p>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={() => setEditing(true)}>
          Changer
        </Button>
      </li>
    );
  }

  return (
    <li className="rounded-xl border border-border bg-card p-3 space-y-3">
      <p className="font-semibold text-foreground">{ingredient.nom}</p>
      <Input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label={`Rechercher « ${ingredient.nom} » dans la table CIQUAL`}
      />
      {results.isFetching && (
        <p className="text-[15px] text-muted-foreground flex items-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden /> Recherche…
        </p>
      )}
      {results.isError && <p className="text-[15px] text-destructive">La recherche a échoué. Modifie le texte pour réessayer.</p>}
      {!results.isFetching && results.data && results.data.length === 0 && (
        <p className="text-[15px] text-muted-foreground">Aucun aliment trouvé. Essaie un autre mot.</p>
      )}
      {results.data && results.data.length > 0 && (
        <ul className="space-y-2">
          {results.data.map((food) => (
            <li key={food.id}>
              <button
                type="button"
                disabled={save.isPending}
                onClick={() => choose({ ciqual_food_id: food.id, ignored: false }, food.nom)}
                className="w-full text-left rounded-lg border border-border px-3 py-2 min-h-[44px] hover:bg-muted disabled:opacity-60"
              >
                <span className="block text-foreground">{food.nom}</span>
                <span className="block text-[15px] text-muted-foreground">
                  {food.groupe ?? "Groupe non renseigné"} ·{" "}
                  {food.calories_100g === null ? "kcal non renseignées" : `${Math.round(Number(food.calories_100g))} kcal / 100 g`}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <Button
        type="button"
        variant="ghost"
        disabled={save.isPending}
        onClick={() => choose({ ciqual_food_id: null, ignored: true }, null)}
      >
        Ignorer cet ingrédient
      </Button>
    </li>
  );
}
