import { useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Loader2, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import IngredientMappingRow from "@/components/IngredientMappingRow";
import { useIngredientMappings, useSavedRecipes, useSaveImportedRecipes } from "@/hooks/useMyRecipes";
import { parseRecipeFile, type ImportedFile } from "@/lib/recipeImport";

export default function MyRecipesPage() {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<ImportedFile | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  // Ingrédients sans correspondance au moment de l'import : ce sont eux qu'on demande.
  const [askedKeys, setAskedKeys] = useState<string[] | null>(null);

  const keys = useMemo(() => file?.ingredients.map((i) => i.cle) ?? [], [file]);
  const mappings = useIngredientMappings(keys);
  const saved = useSavedRecipes();
  const saveRecipes = useSaveImportedRecipes();

  const byKey = useMemo(() => new Map((mappings.data ?? []).map((m) => [m.ingredient_key, m])), [mappings.data]);
  if (file && askedKeys === null && mappings.data) {
    setAskedKeys(keys.filter((k) => !byKey.has(k)));
  }
  const pendingCount = keys.filter((k) => !byKey.has(k)).length;
  const ready = !!file && !!mappings.data && pendingCount === 0;

  const onPick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    const result = parseRecipeFile(await f.text());
    setAskedKeys(null);
    if ("error" in result) {
      setFile(null);
      setFileError(result.error);
      return;
    }
    setFileError(null);
    setFile(result.data);
  };

  const onSave = async () => {
    if (!file) return;
    try {
      await saveRecipes.mutateAsync(file);
      toast.success(`${file.recettes.length} recette${file.recettes.length > 1 ? "s" : ""} enregistrée${file.recettes.length > 1 ? "s" : ""}`);
      setFile(null);
      setAskedKeys(null);
    } catch {
      toast.error("L'enregistrement a échoué. Tu peux relancer l'import du même fichier.");
    }
  };

  const asked = file?.ingredients.filter((i) => askedKeys?.includes(i.cle)) ?? [];

  return (
    <div className="pb-28 px-4 pt-6 bg-background min-h-screen max-w-lg mx-auto">
      <div className="flex items-center gap-2 mb-4">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-muted" aria-label="Retour">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-bold text-foreground">📖 Mes recettes</h1>
      </div>

      <input ref={inputRef} type="file" accept=".json,application/json" className="hidden" onChange={onPick} data-testid="recipe-file-input" />
      <Button onClick={() => inputRef.current?.click()} className="w-full mb-2">
        <Upload className="w-4 h-4 mr-2" />
        Importer des recettes
      </Button>
      <p className="text-[15px] text-muted-foreground text-center mb-5">Fichier .json exporté de ton batch cooking.</p>

      {fileError && (
        <div role="alert" className="rounded-xl border border-destructive bg-destructive/10 p-3 mb-5 text-destructive">
          {fileError}
        </div>
      )}

      {file && (
        <section className="mb-8 space-y-4">
          <p className="text-foreground">
            {file.serie ? <strong>{file.serie} : </strong> : null}
            {file.recettes.length} recette{file.recettes.length > 1 ? "s" : ""}, {file.ingredients.length} ingrédient
            {file.ingredients.length > 1 ? "s" : ""}.
          </p>

          {mappings.isLoading && <p className="text-muted-foreground">Chargement…</p>}
          {mappings.isError && <p className="text-destructive">Impossible de lire tes associations. Recharge la page.</p>}

          {asked.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-1">Ingrédients à associer</h2>
              <p className="text-[15px] text-muted-foreground mb-3">
                {pendingCount === 0
                  ? "Tout est associé."
                  : `Choisis l'aliment CIQUAL correspondant, ou ignore-le. Reste : ${pendingCount}.`}
              </p>
              <ul className="space-y-3">
                {asked.map((ing) => (
                  <IngredientMappingRow key={ing.cle} ingredient={ing} mapping={byKey.get(ing.cle)} />
                ))}
              </ul>
            </div>
          )}
          {askedKeys !== null && asked.length === 0 && (
            <p className="text-muted-foreground">Tous les ingrédients ont déjà été associés lors d'un import précédent.</p>
          )}

          <Button onClick={onSave} disabled={!ready || saveRecipes.isPending} className="w-full">
            {saveRecipes.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            Enregistrer les recettes
          </Button>
        </section>
      )}

      <section>
        <h2 className="text-lg font-semibold text-foreground mb-3">Recettes enregistrées</h2>
        {saved.isLoading && <p className="text-muted-foreground">Chargement…</p>}
        {saved.isError && <p className="text-destructive">Impossible de charger tes recettes.</p>}
        {saved.data && saved.data.length === 0 && <p className="text-muted-foreground">Aucune recette pour l'instant.</p>}
        {saved.data && saved.data.length > 0 && (
          <ul className="space-y-2">
            {saved.data.map((r) => (
              <li key={r.id} className="rounded-xl border border-border bg-card p-3">
                <p className="font-semibold text-foreground">{r.name}</p>
                <p className="text-[15px] text-muted-foreground">
                  Portions : {r.recipe_portions.map((p) => p.label).sort().join(", ") || "aucune"}
                </p>
                {(r.fridge_days !== null || r.freezing) && (
                  <p className="text-[15px] text-muted-foreground">
                    {r.fridge_days !== null && `Frigo : ${r.fridge_days} j`}
                    {r.fridge_days !== null && r.freezing && " · "}
                    {r.freezing && `Congélation : ${r.freezing}`}
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
