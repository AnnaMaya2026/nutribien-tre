-- 1. recipes
CREATE TABLE public.recipes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  external_id text,
  name text NOT NULL,
  source text NOT NULL DEFAULT 'batch-cooking',
  fridge_days integer,
  freezing text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT recipes_user_external_unique UNIQUE (user_id, external_id)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.recipes TO authenticated;
GRANT ALL ON public.recipes TO service_role;
ALTER TABLE public.recipes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own recipes select" ON public.recipes FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()));
CREATE POLICY "Own recipes insert" ON public.recipes FOR INSERT TO authenticated
  WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "Own recipes update" ON public.recipes FOR UPDATE TO authenticated
  USING (user_id = (select auth.uid())) WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "Own recipes delete" ON public.recipes FOR DELETE TO authenticated
  USING (user_id = (select auth.uid()));
CREATE TRIGGER update_recipes_updated_at BEFORE UPDATE ON public.recipes
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- 2. recipe_portions (mêmes colonnes nutritionnelles que food_logs, toutes NULL, sans défaut)
CREATE TABLE public.recipe_portions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  recipe_id uuid NOT NULL REFERENCES public.recipes(id) ON DELETE CASCADE,
  user_id uuid NOT NULL,
  label text NOT NULL,
  calories numeric, proteins numeric, carbs numeric, fats numeric, fibres numeric,
  calcium numeric, vitamin_d numeric, magnesium numeric, iron numeric, omega3 numeric,
  phytoestrogens numeric, vitamin_b12 numeric, potassium numeric, zinc numeric,
  vitamin_k numeric, vitamin_b6 numeric, vitamin_b9 numeric, vitamin_e numeric,
  sel numeric, sodium numeric, sucres numeric, acides_gras_satures numeric,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT recipe_portions_recipe_label_unique UNIQUE (recipe_id, label)
);
CREATE INDEX recipe_portions_user_id_idx ON public.recipe_portions (user_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.recipe_portions TO authenticated;
GRANT ALL ON public.recipe_portions TO service_role;
ALTER TABLE public.recipe_portions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own portions select" ON public.recipe_portions FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()));
CREATE POLICY "Own portions insert" ON public.recipe_portions FOR INSERT TO authenticated
  WITH CHECK (user_id = (select auth.uid())
    AND recipe_id IN (SELECT id FROM public.recipes WHERE user_id = (select auth.uid())));
CREATE POLICY "Own portions update" ON public.recipe_portions FOR UPDATE TO authenticated
  USING (user_id = (select auth.uid()))
  WITH CHECK (user_id = (select auth.uid())
    AND recipe_id IN (SELECT id FROM public.recipes WHERE user_id = (select auth.uid())));
CREATE POLICY "Own portions delete" ON public.recipe_portions FOR DELETE TO authenticated
  USING (user_id = (select auth.uid()));

-- 3. recipe_ingredients
CREATE TABLE public.recipe_ingredients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  portion_id uuid NOT NULL REFERENCES public.recipe_portions(id) ON DELETE CASCADE,
  user_id uuid NOT NULL,
  ingredient_key text NOT NULL,
  ingredient_name text NOT NULL,
  grams numeric,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX recipe_ingredients_portion_id_idx ON public.recipe_ingredients (portion_id);
CREATE INDEX recipe_ingredients_user_id_idx ON public.recipe_ingredients (user_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.recipe_ingredients TO authenticated;
GRANT ALL ON public.recipe_ingredients TO service_role;
ALTER TABLE public.recipe_ingredients ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own ingredients select" ON public.recipe_ingredients FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()));
CREATE POLICY "Own ingredients insert" ON public.recipe_ingredients FOR INSERT TO authenticated
  WITH CHECK (user_id = (select auth.uid())
    AND portion_id IN (SELECT id FROM public.recipe_portions WHERE user_id = (select auth.uid())));
CREATE POLICY "Own ingredients update" ON public.recipe_ingredients FOR UPDATE TO authenticated
  USING (user_id = (select auth.uid()))
  WITH CHECK (user_id = (select auth.uid())
    AND portion_id IN (SELECT id FROM public.recipe_portions WHERE user_id = (select auth.uid())));
CREATE POLICY "Own ingredients delete" ON public.recipe_ingredients FOR DELETE TO authenticated
  USING (user_id = (select auth.uid()));

-- 4. ingredient_mappings
CREATE TABLE public.ingredient_mappings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  ingredient_key text NOT NULL,
  ciqual_food_id integer REFERENCES public.aliments_ciqual(id) ON DELETE SET NULL,
  search_label text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT ingredient_mappings_user_key_unique UNIQUE (user_id, ingredient_key)
);
CREATE INDEX ingredient_mappings_ciqual_food_id_idx ON public.ingredient_mappings (ciqual_food_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ingredient_mappings TO authenticated;
GRANT ALL ON public.ingredient_mappings TO service_role;
ALTER TABLE public.ingredient_mappings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Own mappings select" ON public.ingredient_mappings FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()));
CREATE POLICY "Own mappings insert" ON public.ingredient_mappings FOR INSERT TO authenticated
  WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "Own mappings update" ON public.ingredient_mappings FOR UPDATE TO authenticated
  USING (user_id = (select auth.uid())) WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "Own mappings delete" ON public.ingredient_mappings FOR DELETE TO authenticated
  USING (user_id = (select auth.uid()));