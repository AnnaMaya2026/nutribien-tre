import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";
import { parisDayKey } from "@/lib/parisDate";
import { toast } from "sonner";
import { knownVitaminK, scaleVitaminK } from "@/lib/vitaminK";

export function useFoodLogs(date?: string) {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const today = date || parisDayKey();

  // Only an explicit, unique CIQUAL link may override the entered vitamin K.
  const linkedVitaminK = async (name: string | null | undefined, grams: number | null | undefined) => {
    if (!name) return undefined;
    const { data, error } = await supabase.from("aliments_ciqual")
      .select("vitamine_k_100g").eq("nom", name).limit(2);
    if (error) throw error;
    if (data?.length !== 1) return undefined;
    return scaleVitaminK(data[0].vitamine_k_100g, grams);
  };

  const { data: logs = [], isLoading } = useQuery({
    queryKey: ["food_logs", user?.id, today],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("food_logs")
        .select("*")
        .eq("user_id", user.id)
        .eq("logged_at", today)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });

  const weekLogs = useQuery({
    queryKey: ["food_logs_week", user?.id],
    queryFn: async () => {
      if (!user) return [];
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 6);
      const { data, error } = await supabase
        .from("food_logs")
        .select("*")
        .eq("user_id", user.id)
        .gte("logged_at", parisDayKey(weekAgo))
        .order("logged_at", { ascending: true });
      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });

  const addLog = useMutation({
    mutationFn: async (log: {
      food_name: string;
      portion_size: number;
      calories: number;
      proteins: number;
      carbs: number;
      fats: number;
      fibres: number;
      calcium: number | null;
      vitamin_d: number | null;
      magnesium: number | null;
      iron: number | null;
      omega3: number | null;
      phytoestrogens: number | null;
      vitamin_b12: number | null;
      potassium: number | null;
      zinc: number | null;
      vitamin_k: number | null;
      vitamin_b6: number | null;
      vitamin_b9: number | null;
      vitamin_e: number | null;
      meal_type: string;
      /** Mode de saisie et aliment CIQUAL utilisé pour le calcul. */
      source?: string | null;
      ciqual_name?: string | null;
    }) => {
      if (!user) throw new Error("Not authenticated");
      const vitaminK = await linkedVitaminK(log.ciqual_name, log.portion_size);
      const entry = {
        ...log,
        vitamin_k: vitaminK === undefined ? knownVitaminK(log.vitamin_k) : vitaminK,
        user_id: user.id,
        logged_at: today,
      };
      const { error } = await supabase.from("food_logs").insert(entry);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["food_logs"] });
      queryClient.invalidateQueries({ queryKey: ["food_logs_week"] });
    },
  });

  const updateLog = useMutation({
    mutationFn: async ({
      id,
      ...updates
    }: {
      id: string;
      meal_type?: string;
      portion_size?: number;
      calories?: number;
      proteins?: number;
      carbs?: number;
      fats?: number;
      fibres?: number;
      sel?: number;
      sodium?: number;
      sucres?: number;
      acides_gras_satures?: number;
      calcium?: number;
      vitamin_d?: number;
      magnesium?: number;
      iron?: number;
      omega3?: number;
      phytoestrogens?: number;
      vitamin_b12?: number;
      potassium?: number;
      zinc?: number;
      vitamin_k?: number | null;
      vitamin_b6?: number;
      vitamin_b9?: number;
      vitamin_e?: number;
    }) => {
      if ("vitamin_k" in updates) updates.vitamin_k = knownVitaminK(updates.vitamin_k);
      if ("vitamin_k" in updates || "portion_size" in updates) {
        const { data: existing, error } = await supabase.from("food_logs")
          .select("ciqual_name, portion_size").eq("id", id).single();
        if (error) throw error;
        const vitaminK = await linkedVitaminK(existing.ciqual_name, updates.portion_size ?? existing.portion_size);
        if (vitaminK !== undefined) updates.vitamin_k = vitaminK;
      }
      const { error } = await supabase.from("food_logs").update(updates).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["food_logs"] });
      queryClient.invalidateQueries({ queryKey: ["food_logs_week"] });
    },
  });

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ["food_logs"] });
    queryClient.invalidateQueries({ queryKey: ["food_logs_week"] });
  };

  /** Supprime un aliment et propose « Annuler » pendant quelques secondes. */
  const deleteLog = useMutation({
    mutationFn: async (id: string) => {
      // La ligne complète est lue avant suppression pour pouvoir la remettre telle quelle.
      const { data: row } = await supabase.from("food_logs").select("*").eq("id", id).maybeSingle();
      const { error } = await supabase.from("food_logs").delete().eq("id", id);
      if (error) throw error;
      return row;
    },
    onSuccess: (row) => {
      refresh();
      if (!row) return;
      toast(`« ${row.food_name} » supprimé`, {
        duration: 6000,
        action: {
          label: "Annuler",
          onClick: async () => {
            const { error } = await supabase.from("food_logs").insert(row);
            if (error) toast.error("Impossible de remettre cet aliment. Ajoute-le à nouveau.");
            refresh();
          },
        },
      });
    },
    onError: () => toast.error("La suppression n'a pas fonctionné. Réessaie."),
  });

  return { logs, isLoading, addLog, updateLog, deleteLog, weekLogs: weekLogs.data || [] };
}
