# Correction ciblée de la vitamine K

## Vérifications effectuées — lecture seule
- La colonne CIQUAL est `public.aliments_ciqual.vitamine_k_100g` (µg/100 g). Elle accepte NULL, mais sa valeur par défaut est actuellement 0.
- Sur 3 488 aliments, 2 787 ont une valeur 0 et aucun n’a NULL. `Épinard, cru` (id 439) affiche 0.
- `food_logs.vitamin_k` accepte aussi NULL, avec un défaut 0.
- 42 lignes du journal ont un `ciqual_name` correspondant exactement à un aliment CIQUAL. Sur les valeurs actuelles, 4 seraient modifiées par le recalcul.
- Le calcul depuis la recherche alimentaire conserve déjà NULL ; il faut sécuriser les autres chemins d’enregistrement et le bilan.

**Aucune donnée ni aucun code de l’application n’a été modifié.** La valeur d’environ 480 µg citée pour les épinards ne sera pas injectée sans confirmation dans le fichier CIQUAL.

## Prérequis pour corriger les données
Joindre le fichier CIQUAL utilisé pour cette base. Les zéros actuels ne permettent pas de retrouver les anciennes mentions « - », « traces » ou « < x ». Ne pas convertir tous les zéros en NULL et ne pas importer les autres nutriments.

## Requêtes proposées, avant exécution
### 1. Retirer uniquement les deux valeurs par défaut trompeuses
Changement de schéma via une migration ; aucune ligne existante n’est modifiée par ces instructions.

```sql
ALTER TABLE public.aliments_ciqual
  ALTER COLUMN vitamine_k_100g DROP DEFAULT;
ALTER TABLE public.food_logs
  ALTER COLUMN vitamin_k DROP DEFAULT;
```

### 2. Corriger uniquement la vitamine K à partir du fichier source
Les instructions suivantes seront exécutées dans une même transaction. La table temporaire sera alimentée exclusivement avec les identifiants CIQUAL existants, vérifiés contre le fichier source, et les mentions originales de vitamine K. Les INSERT exacts seront présentés après réception du fichier, avant leur exécution. Aucun identifiant ne sera associé par une supposition.

```sql
BEGIN;

CREATE TEMP TABLE ciqual_vitamin_k_source (
  ciqual_id integer PRIMARY KEY,
  raw_value text
) ON COMMIT DROP;

-- Les INSERT issus du fichier source seront présentés ici avant exécution.

WITH parsed AS (
  SELECT ciqual_id,
    CASE
      WHEN btrim(raw_value) ~ '^[0-9]+([.,][0-9]+)?$'
        THEN replace(btrim(raw_value), ',', '.')::numeric
      ELSE NULL
    END AS vitamin_k
  FROM ciqual_vitamin_k_source
)
UPDATE public.aliments_ciqual AS c
SET vitamine_k_100g = p.vitamin_k
FROM parsed AS p
WHERE c.id = p.ciqual_id
  AND c.vitamine_k_100g IS DISTINCT FROM p.vitamin_k;
```

Ainsi, `0` reste 0 ; `-`, `traces`, `< x` et les cellules vides deviennent NULL. Toute autre mention du fichier sera examinée avant de finaliser les INSERT.

### 3. Recalculer seulement les entrées explicitement liées à CIQUAL
Même transaction, après la correction de CIQUAL ; une correspondance exacte et unique sur `ciqual_name` est exigée. Aucune correspondance ne sera déduite du nom affiché dans le journal. Sans quantité connue, la valeur recalculée est NULL.

```sql
WITH unique_ciqual AS (
  SELECT nom, max(vitamine_k_100g) AS vitamin_k_100g
  FROM public.aliments_ciqual
  WHERE nom IS NOT NULL
  GROUP BY nom
  HAVING count(*) = 1
)
UPDATE public.food_logs AS l
SET vitamin_k = round(c.vitamin_k_100g * l.portion_size / 100, 1)
FROM unique_ciqual AS c
WHERE l.ciqual_name = c.nom
  AND l.vitamin_k IS DISTINCT FROM
      round(c.vitamin_k_100g * l.portion_size / 100, 1);

COMMIT;
```

Les quantités utilisées sont les quantités enregistrées, conformément au calcul actuel de l’application. Les lignes non liées restent inchangées. Les autres nutriments et les règles de sécurité restent inchangés.

### 4. Contrôler les résultats en lecture seule
```sql
SELECT count(*) AS total,
       count(*) FILTER (WHERE vitamine_k_100g IS NULL) AS sans_donnee,
       count(*) FILTER (WHERE vitamine_k_100g = 0) AS vrais_zeros
FROM public.aliments_ciqual;

SELECT id, nom, vitamine_k_100g
FROM public.aliments_ciqual
WHERE id = 439;

SELECT l.logged_at,
       sum(l.vitamin_k) AS vitamine_k_connue,
       count(*) FILTER (WHERE l.vitamin_k IS NULL) AS aliments_sans_donnee
FROM public.food_logs AS l
WHERE l.user_id = auth.uid()
GROUP BY l.logged_at;
```
Le dernier contrôle est exécuté dans une session utilisatrice connectée ; il ne retourne pas les journées d’autres utilisatrices.

## Correction dans l’application
- À l’enregistrement et lors d’un changement de quantité : vitamine K CIQUAL inconnue → NULL, jamais 0. Conserver les vrais zéros.
- Au bilan journalier : somme des seules valeurs connues, compléments inchangés, avec « X aliment(s) sans donnée pour la vitamine K » à côté du total. Si aucun aliment n’a une valeur connue, afficher « — » pour l’alimentation plutôt qu’un faux zéro.
- Quand des données manquent, retirer l’indication de manque et la couleur de manque pour la vitamine K seulement. Transmettre l’état incomplet dans les chiffres du jour pour que le récapitulatif ne le traite pas comme un déficit.
- Ne changer aucun calcul, aucune alerte ni aucune donnée d’un autre nutriment.

## Vérification
Tests ciblés : source NULL conservée ; vrai zéro conservé ; mentions « - », « traces », « < x » inconnues ; recalcul proportionnel ; somme connue et comptage des données absentes ; absence d’alerte de manque si le bilan K est incomplet. Vérifier ensuite le bilan dans une session connectée, et annoncer les nombres exacts de lignes corrigées.

## Autorisation
L’approbation autorise la correction ciblée décrite ici. La correction des données CIQUAL reste suspendue jusqu’à réception du fichier source et présentation des INSERT exacts. Aucun import global CIQUAL ne sera exécuté.
