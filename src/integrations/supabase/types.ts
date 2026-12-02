export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      activity_mets: {
        Row: {
          activite: string
          commentaire: string | null
          id: number
          met: number
        }
        ComputedFields: never
        Insert: {
          activite: string
          commentaire?: string | null
          id?: number
          met: number
        }
        Update: {
          activite?: string
          commentaire?: string | null
          id?: number
          met?: number
        }
        Relationships: []
      }
      aliments_ciqual: {
        Row: {
          calcium_100g: number | null
          calories_100g: number | null
          fer_100g: number | null
          fibres_100g: number | null
          glucides_100g: number | null
          groupe: string | null
          id: number
          lipides_100g: number | null
          magnesium_100g: number | null
          nom: string | null
          omega3_total_100g: number | null
          phytoestrogenes_100mg: number | null
          potassium_100g: number | null
          proteines_100g: number | null
          vitamine_b12_100g: number | null
          vitamine_b6_100g: number | null
          vitamine_b9_100g: number | null
          vitamine_d_100g: number | null
          vitamine_e_100g: number | null
          vitamine_k_100g: number | null
          zinc_100g: number | null
        }
        ComputedFields: never
        Insert: {
          calcium_100g?: number | null
          calories_100g?: number | null
          fer_100g?: number | null
          fibres_100g?: number | null
          glucides_100g?: number | null
          groupe?: string | null
          id?: number
          lipides_100g?: number | null
          magnesium_100g?: number | null
          nom?: string | null
          omega3_total_100g?: number | null
          phytoestrogenes_100mg?: number | null
          potassium_100g?: number | null
          proteines_100g?: number | null
          vitamine_b12_100g?: number | null
          vitamine_b6_100g?: number | null
          vitamine_b9_100g?: number | null
          vitamine_d_100g?: number | null
          vitamine_e_100g?: number | null
          vitamine_k_100g?: number | null
          zinc_100g?: number | null
        }
        Update: {
          calcium_100g?: number | null
          calories_100g?: number | null
          fer_100g?: number | null
          fibres_100g?: number | null
          glucides_100g?: number | null
          groupe?: string | null
          id?: number
          lipides_100g?: number | null
          magnesium_100g?: number | null
          nom?: string | null
          omega3_total_100g?: number | null
          phytoestrogenes_100mg?: number | null
          potassium_100g?: number | null
          proteines_100g?: number | null
          vitamine_b12_100g?: number | null
          vitamine_b6_100g?: number | null
          vitamine_b9_100g?: number | null
          vitamine_d_100g?: number | null
          vitamine_e_100g?: number | null
          vitamine_k_100g?: number | null
          zinc_100g?: number | null
        }
        Relationships: []
      }
      api_usage: {
        Row: {
          call_count: number
          function_name: string
          usage_date: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          call_count?: number
          function_name: string
          usage_date: string
          user_id: string
        }
        Update: {
          call_count?: number
          function_name?: string
          usage_date?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "api_usage_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      daily_challenges: {
        Row: {
          challenge_date: string
          challenge_text: string
          completed: boolean
          completed_at: string | null
          created_at: string
          id: string
          nutrient_key: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          challenge_date?: string
          challenge_text: string
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          id?: string
          nutrient_key?: string | null
          user_id: string
        }
        Update: {
          challenge_date?: string
          challenge_text?: string
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          id?: string
          nutrient_key?: string | null
          user_id?: string
        }
        Relationships: []
      }
      daily_recaps: {
        Row: {
          created_at: string
          id: string
          recap_date: string
          recap_text: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          recap_date?: string
          recap_text: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          recap_date?: string
          recap_text?: string
          user_id?: string
        }
        Relationships: []
      }
      favorite_meal_items: {
        Row: {
          acides_gras_satures: number | null
          brand: string | null
          calcium: number | null
          calories: number | null
          carbs: number | null
          ciqual_name: string | null
          fats: number | null
          favorite_meal_id: string
          fibres: number | null
          food_name: string
          id: string
          ingredients: Json | null
          iron: number | null
          magnesium: number | null
          micros_coverage_percent: number | null
          micros_estimes: boolean
          omega3: number | null
          phytoestrogens: number | null
          portion_size: number | null
          potassium: number | null
          proteins: number | null
          sel: number | null
          sodium: number | null
          source: string | null
          sucres: number | null
          vitamin_b12: number | null
          vitamin_b6: number | null
          vitamin_b9: number | null
          vitamin_d: number | null
          vitamin_e: number | null
          vitamin_k: number | null
          zinc: number | null
        }
        ComputedFields: never
        Insert: {
          acides_gras_satures?: number | null
          brand?: string | null
          calcium?: number | null
          calories?: number | null
          carbs?: number | null
          ciqual_name?: string | null
          fats?: number | null
          favorite_meal_id: string
          fibres?: number | null
          food_name: string
          id?: string
          ingredients?: Json | null
          iron?: number | null
          magnesium?: number | null
          micros_coverage_percent?: number | null
          micros_estimes?: boolean
          omega3?: number | null
          phytoestrogens?: number | null
          portion_size?: number | null
          potassium?: number | null
          proteins?: number | null
          sel?: number | null
          sodium?: number | null
          source?: string | null
          sucres?: number | null
          vitamin_b12?: number | null
          vitamin_b6?: number | null
          vitamin_b9?: number | null
          vitamin_d?: number | null
          vitamin_e?: number | null
          vitamin_k?: number | null
          zinc?: number | null
        }
        Update: {
          acides_gras_satures?: number | null
          brand?: string | null
          calcium?: number | null
          calories?: number | null
          carbs?: number | null
          ciqual_name?: string | null
          fats?: number | null
          favorite_meal_id?: string
          fibres?: number | null
          food_name?: string
          id?: string
          ingredients?: Json | null
          iron?: number | null
          magnesium?: number | null
          micros_coverage_percent?: number | null
          micros_estimes?: boolean
          omega3?: number | null
          phytoestrogens?: number | null
          portion_size?: number | null
          potassium?: number | null
          proteins?: number | null
          sel?: number | null
          sodium?: number | null
          source?: string | null
          sucres?: number | null
          vitamin_b12?: number | null
          vitamin_b6?: number | null
          vitamin_b9?: number | null
          vitamin_d?: number | null
          vitamin_e?: number | null
          vitamin_k?: number | null
          zinc?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "favorite_meal_items_favorite_meal_id_fkey"
            columns: ["favorite_meal_id"]
            isOneToOne: false
            referencedRelation: "favorite_meals"
            referencedColumns: ["id"]
          },
        ]
      }
      favorite_meals: {
        Row: {
          created_at: string
          id: string
          meal_type: string
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          meal_type: string
          name: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          meal_type?: string
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      feedback: {
        Row: {
          category: string
          created_at: string
          id: string
          message: string
          rating: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          id?: string
          message: string
          rating: number
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string
          id?: string
          message?: string
          rating?: number
          user_id?: string
        }
        Relationships: []
      }
      food_logs: {
        Row: {
          acides_gras_satures: number | null
          brand: string | null
          calcium: number | null
          calories: number | null
          carbs: number | null
          ciqual_name: string | null
          created_at: string
          fats: number | null
          fibres: number | null
          food_name: string
          id: string
          ingredients: Json | null
          iron: number | null
          logged_at: string
          magnesium: number | null
          meal_type: string | null
          micros_coverage_percent: number | null
          micros_estimes: boolean
          omega3: number | null
          phytoestrogens: number | null
          portion_size: number | null
          potassium: number | null
          proteins: number | null
          sel: number | null
          sodium: number | null
          source: string | null
          sucres: number | null
          user_id: string
          vitamin_b12: number | null
          vitamin_b6: number | null
          vitamin_b9: number | null
          vitamin_d: number | null
          vitamin_e: number | null
          vitamin_k: number | null
          zinc: number | null
        }
        ComputedFields: never
        Insert: {
          acides_gras_satures?: number | null
          brand?: string | null
          calcium?: number | null
          calories?: number | null
          carbs?: number | null
          ciqual_name?: string | null
          created_at?: string
          fats?: number | null
          fibres?: number | null
          food_name: string
          id?: string
          ingredients?: Json | null
          iron?: number | null
          logged_at?: string
          magnesium?: number | null
          meal_type?: string | null
          micros_coverage_percent?: number | null
          micros_estimes?: boolean
          omega3?: number | null
          phytoestrogens?: number | null
          portion_size?: number | null
          potassium?: number | null
          proteins?: number | null
          sel?: number | null
          sodium?: number | null
          source?: string | null
          sucres?: number | null
          user_id: string
          vitamin_b12?: number | null
          vitamin_b6?: number | null
          vitamin_b9?: number | null
          vitamin_d?: number | null
          vitamin_e?: number | null
          vitamin_k?: number | null
          zinc?: number | null
        }
        Update: {
          acides_gras_satures?: number | null
          brand?: string | null
          calcium?: number | null
          calories?: number | null
          carbs?: number | null
          ciqual_name?: string | null
          created_at?: string
          fats?: number | null
          fibres?: number | null
          food_name?: string
          id?: string
          ingredients?: Json | null
          iron?: number | null
          logged_at?: string
          magnesium?: number | null
          meal_type?: string | null
          micros_coverage_percent?: number | null
          micros_estimes?: boolean
          omega3?: number | null
          phytoestrogens?: number | null
          portion_size?: number | null
          potassium?: number | null
          proteins?: number | null
          sel?: number | null
          sodium?: number | null
          source?: string | null
          sucres?: number | null
          user_id?: string
          vitamin_b12?: number | null
          vitamin_b6?: number | null
          vitamin_b9?: number | null
          vitamin_d?: number | null
          vitamin_e?: number | null
          vitamin_k?: number | null
          zinc?: number | null
        }
        Relationships: []
      }
      habit_logs: {
        Row: {
          count: number
          created_at: string
          goal: number
          habit_emoji: string | null
          habit_key: string
          habit_name: string
          id: string
          logged_at: string
          unit: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          count?: number
          created_at?: string
          goal?: number
          habit_emoji?: string | null
          habit_key: string
          habit_name: string
          id?: string
          logged_at?: string
          unit?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          count?: number
          created_at?: string
          goal?: number
          habit_emoji?: string | null
          habit_key?: string
          habit_name?: string
          id?: string
          logged_at?: string
          unit?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ingredient_mappings: {
        Row: {
          ciqual_food_id: number | null
          created_at: string
          id: string
          ignored: boolean
          ingredient_key: string
          search_label: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ciqual_food_id?: number | null
          created_at?: string
          id?: string
          ignored?: boolean
          ingredient_key: string
          search_label?: string | null
          user_id: string
        }
        Update: {
          ciqual_food_id?: number | null
          created_at?: string
          id?: string
          ignored?: boolean
          ingredient_key?: string
          search_label?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ingredient_mappings_ciqual_food_id_fkey"
            columns: ["ciqual_food_id"]
            isOneToOne: false
            referencedRelation: "aliments_ciqual"
            referencedColumns: ["id"]
          },
        ]
      }
      journal_entries: {
        Row: {
          category: string
          content: string
          created_at: string
          entry_date: string
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          content: string
          created_at?: string
          entry_date?: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string
          content?: string
          created_at?: string
          entry_date?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      nutrient_references: {
        Row: {
          ar_etiquetage_ue: number | null
          limite_haute: number | null
          nutrient_key: string
          rnp_anses: number | null
          unite: string
        }
        ComputedFields: never
        Insert: {
          ar_etiquetage_ue?: number | null
          limite_haute?: number | null
          nutrient_key: string
          rnp_anses?: number | null
          unite: string
        }
        Update: {
          ar_etiquetage_ue?: number | null
          limite_haute?: number | null
          nutrient_key?: string
          rnp_anses?: number | null
          unite?: string
        }
        Relationships: []
      }
      nutrient_reports: {
        Row: {
          aliment_nom: string
          comment: string | null
          created_at: string
          current_value: number | null
          id: string
          nutrient_name: string
          suggested_value: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          aliment_nom: string
          comment?: string | null
          created_at?: string
          current_value?: number | null
          id?: string
          nutrient_name: string
          suggested_value?: number | null
          user_id: string
        }
        Update: {
          aliment_nom?: string
          comment?: string | null
          created_at?: string
          current_value?: number | null
          id?: string
          nutrient_name?: string
          suggested_value?: number | null
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          activity_level: string | null
          age: number | null
          best_streak: number
          birth_year: number | null
          created_at: string
          current_streak: number
          custom_symptoms: string[] | null
          daily_calorie_goal: number | null
          daily_message_count: number
          dietary_preferences: string[] | null
          disabled_symptoms: string[] | null
          display_name: string | null
          duration_of_changes: string | null
          feature_tour_completed: boolean | null
          getting_started_dismissed: boolean | null
          health_conditions: string[] | null
          health_other: string | null
          height: number | null
          hydration_goal: number | null
          id: string
          last_message_date: string | null
          last_streak_date: string | null
          main_symptom: string | null
          medical_disclaimer_dismissed: boolean
          menopause_stage: string | null
          nutritional_diagnosis: Json | null
          objective: string | null
          onboarding_completed: boolean | null
          profile_completed: boolean | null
          seen_diagnosis: boolean | null
          seen_welcome: boolean | null
          selected_statements: string[] | null
          sophie_first_message: string | null
          sophie_preferences: NonNullable<Json>
          sophie_trends_summary: string | null
          sophie_trends_updated_at: string | null
          symptoms: string[] | null
          updated_at: string
          user_id: string
          weight: number | null
        }
        ComputedFields: never
        Insert: {
          activity_level?: string | null
          age?: number | null
          best_streak?: number
          birth_year?: number | null
          created_at?: string
          current_streak?: number
          custom_symptoms?: string[] | null
          daily_calorie_goal?: number | null
          daily_message_count?: number
          dietary_preferences?: string[] | null
          disabled_symptoms?: string[] | null
          display_name?: string | null
          duration_of_changes?: string | null
          feature_tour_completed?: boolean | null
          getting_started_dismissed?: boolean | null
          health_conditions?: string[] | null
          health_other?: string | null
          height?: number | null
          hydration_goal?: number | null
          id?: string
          last_message_date?: string | null
          last_streak_date?: string | null
          main_symptom?: string | null
          medical_disclaimer_dismissed?: boolean
          menopause_stage?: string | null
          nutritional_diagnosis?: Json | null
          objective?: string | null
          onboarding_completed?: boolean | null
          profile_completed?: boolean | null
          seen_diagnosis?: boolean | null
          seen_welcome?: boolean | null
          selected_statements?: string[] | null
          sophie_first_message?: string | null
          sophie_preferences?: NonNullable<Json>
          sophie_trends_summary?: string | null
          sophie_trends_updated_at?: string | null
          symptoms?: string[] | null
          updated_at?: string
          user_id: string
          weight?: number | null
        }
        Update: {
          activity_level?: string | null
          age?: number | null
          best_streak?: number
          birth_year?: number | null
          created_at?: string
          current_streak?: number
          custom_symptoms?: string[] | null
          daily_calorie_goal?: number | null
          daily_message_count?: number
          dietary_preferences?: string[] | null
          disabled_symptoms?: string[] | null
          display_name?: string | null
          duration_of_changes?: string | null
          feature_tour_completed?: boolean | null
          getting_started_dismissed?: boolean | null
          health_conditions?: string[] | null
          health_other?: string | null
          height?: number | null
          hydration_goal?: number | null
          id?: string
          last_message_date?: string | null
          last_streak_date?: string | null
          main_symptom?: string | null
          medical_disclaimer_dismissed?: boolean
          menopause_stage?: string | null
          nutritional_diagnosis?: Json | null
          objective?: string | null
          onboarding_completed?: boolean | null
          profile_completed?: boolean | null
          seen_diagnosis?: boolean | null
          seen_welcome?: boolean | null
          selected_statements?: string[] | null
          sophie_first_message?: string | null
          sophie_preferences?: NonNullable<Json>
          sophie_trends_summary?: string | null
          sophie_trends_updated_at?: string | null
          symptoms?: string[] | null
          updated_at?: string
          user_id?: string
          weight?: number | null
        }
        Relationships: []
      }
      recipe_ingredients: {
        Row: {
          created_at: string
          grams: number | null
          id: string
          ingredient_key: string
          ingredient_name: string
          portion_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          grams?: number | null
          id?: string
          ingredient_key: string
          ingredient_name: string
          portion_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          grams?: number | null
          id?: string
          ingredient_key?: string
          ingredient_name?: string
          portion_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "recipe_ingredients_portion_id_fkey"
            columns: ["portion_id"]
            isOneToOne: false
            referencedRelation: "recipe_portions"
            referencedColumns: ["id"]
          },
        ]
      }
      recipe_portions: {
        Row: {
          acides_gras_satures: number | null
          calcium: number | null
          calories: number | null
          carbs: number | null
          created_at: string
          fats: number | null
          fibres: number | null
          id: string
          iron: number | null
          label: string
          magnesium: number | null
          omega3: number | null
          phytoestrogens: number | null
          potassium: number | null
          proteins: number | null
          recipe_id: string
          sel: number | null
          sodium: number | null
          sucres: number | null
          user_id: string
          vitamin_b12: number | null
          vitamin_b6: number | null
          vitamin_b9: number | null
          vitamin_d: number | null
          vitamin_e: number | null
          vitamin_k: number | null
          zinc: number | null
        }
        ComputedFields: never
        Insert: {
          acides_gras_satures?: number | null
          calcium?: number | null
          calories?: number | null
          carbs?: number | null
          created_at?: string
          fats?: number | null
          fibres?: number | null
          id?: string
          iron?: number | null
          label: string
          magnesium?: number | null
          omega3?: number | null
          phytoestrogens?: number | null
          potassium?: number | null
          proteins?: number | null
          recipe_id: string
          sel?: number | null
          sodium?: number | null
          sucres?: number | null
          user_id: string
          vitamin_b12?: number | null
          vitamin_b6?: number | null
          vitamin_b9?: number | null
          vitamin_d?: number | null
          vitamin_e?: number | null
          vitamin_k?: number | null
          zinc?: number | null
        }
        Update: {
          acides_gras_satures?: number | null
          calcium?: number | null
          calories?: number | null
          carbs?: number | null
          created_at?: string
          fats?: number | null
          fibres?: number | null
          id?: string
          iron?: number | null
          label?: string
          magnesium?: number | null
          omega3?: number | null
          phytoestrogens?: number | null
          potassium?: number | null
          proteins?: number | null
          recipe_id?: string
          sel?: number | null
          sodium?: number | null
          sucres?: number | null
          user_id?: string
          vitamin_b12?: number | null
          vitamin_b6?: number | null
          vitamin_b9?: number | null
          vitamin_d?: number | null
          vitamin_e?: number | null
          vitamin_k?: number | null
          zinc?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "recipe_portions_recipe_id_fkey"
            columns: ["recipe_id"]
            isOneToOne: false
            referencedRelation: "recipes"
            referencedColumns: ["id"]
          },
        ]
      }
      recipes: {
        Row: {
          created_at: string
          external_id: string | null
          freezing: string | null
          fridge_days: number | null
          id: string
          name: string
          source: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          external_id?: string | null
          freezing?: string | null
          fridge_days?: number | null
          id?: string
          name: string
          source?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          external_id?: string | null
          freezing?: string | null
          fridge_days?: number | null
          id?: string
          name?: string
          source?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      routine_logs: {
        Row: {
          calories_burned: number | null
          completed: boolean
          created_at: string
          duration_min: number | null
          id: string
          logged_at: string
          met_used: number | null
          routine_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          calories_burned?: number | null
          completed?: boolean
          created_at?: string
          duration_min?: number | null
          id?: string
          logged_at?: string
          met_used?: number | null
          routine_id: string
          user_id: string
        }
        Update: {
          calories_burned?: number | null
          completed?: boolean
          created_at?: string
          duration_min?: number | null
          id?: string
          logged_at?: string
          met_used?: number | null
          routine_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "routine_logs_routine_id_fkey"
            columns: ["routine_id"]
            isOneToOne: false
            referencedRelation: "routines"
            referencedColumns: ["id"]
          },
        ]
      }
      routines: {
        Row: {
          active: boolean
          activity_key: string | null
          category: string
          created_at: string
          custom_met: number | null
          default_duration_min: number | null
          frequency: string
          id: string
          name: string
          nutrient_amount: number | null
          nutrient_key: string | null
          nutrient_unit: string | null
          provides_nutrient: boolean
          reminder_enabled: boolean
          reminder_time: string | null
          sort_order: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          activity_key?: string | null
          category?: string
          created_at?: string
          custom_met?: number | null
          default_duration_min?: number | null
          frequency?: string
          id?: string
          name: string
          nutrient_amount?: number | null
          nutrient_key?: string | null
          nutrient_unit?: string | null
          provides_nutrient?: boolean
          reminder_enabled?: boolean
          reminder_time?: string | null
          sort_order?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          active?: boolean
          activity_key?: string | null
          category?: string
          created_at?: string
          custom_met?: number | null
          default_duration_min?: number | null
          frequency?: string
          id?: string
          name?: string
          nutrient_amount?: number | null
          nutrient_key?: string | null
          nutrient_unit?: string | null
          provides_nutrient?: boolean
          reminder_enabled?: boolean
          reminder_time?: string | null
          sort_order?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      saved_menus: {
        Row: {
          content: string
          created_at: string
          id: string
          menu_date: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          menu_date?: string
          title: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          menu_date?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      sophie_conversations: {
        Row: {
          conversation_date: string
          created_at: string
          id: string
          message: string
          pinned: boolean
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          conversation_date?: string
          created_at?: string
          id?: string
          message: string
          pinned?: boolean
          role: string
          user_id: string
        }
        Update: {
          conversation_date?: string
          created_at?: string
          id?: string
          message?: string
          pinned?: boolean
          role?: string
          user_id?: string
        }
        Relationships: []
      }
      sophie_evening_messages: {
        Row: {
          challenge: string
          created_at: string
          id: string
          insight: string
          message_date: string
          seen: boolean
          summary: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          challenge: string
          created_at?: string
          id?: string
          insight: string
          message_date?: string
          seen?: boolean
          summary: string
          user_id: string
        }
        Update: {
          challenge?: string
          created_at?: string
          id?: string
          insight?: string
          message_date?: string
          seen?: boolean
          summary?: string
          user_id?: string
        }
        Relationships: []
      }
      supplement_logs: {
        Row: {
          created_at: string
          id: string
          logged_at: string
          quantite: number
          supplement_id: string
          taken: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          logged_at?: string
          quantite?: number
          supplement_id: string
          taken?: boolean
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          logged_at?: string
          quantite?: number
          supplement_id?: string
          taken?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "supplement_logs_supplement_id_fkey"
            columns: ["supplement_id"]
            isOneToOne: false
            referencedRelation: "supplements"
            referencedColumns: ["id"]
          },
        ]
      }
      supplement_nutrients: {
        Row: {
          amount: number
          created_at: string
          id: string
          nutrient_key: string
          supplement_id: string
          unit: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          id?: string
          nutrient_key: string
          supplement_id: string
          unit?: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          nutrient_key?: string
          supplement_id?: string
          unit?: string
        }
        Relationships: [
          {
            foreignKeyName: "supplement_nutrients_supplement_id_fkey"
            columns: ["supplement_id"]
            isOneToOne: false
            referencedRelation: "supplements"
            referencedColumns: ["id"]
          },
        ]
      }
      supplements: {
        Row: {
          actif: boolean
          composition_incomplete: boolean
          created_at: string
          dose_par_prise: number | null
          id: string
          marque: string | null
          nom: string
          periodicite_jours: number | null
          poids_dose_g: number | null
          quotidien: boolean
          source_routine_id: string | null
          unite_dose: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actif?: boolean
          composition_incomplete?: boolean
          created_at?: string
          dose_par_prise?: number | null
          id?: string
          marque?: string | null
          nom: string
          periodicite_jours?: number | null
          poids_dose_g?: number | null
          quotidien?: boolean
          source_routine_id?: string | null
          unite_dose?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          actif?: boolean
          composition_incomplete?: boolean
          created_at?: string
          dose_par_prise?: number | null
          id?: string
          marque?: string | null
          nom?: string
          periodicite_jours?: number | null
          poids_dose_g?: number | null
          quotidien?: boolean
          source_routine_id?: string | null
          unite_dose?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      symptom_logs: {
        Row: {
          bouffees_chaleur: number | null
          created_at: string
          fatigue: number | null
          id: string
          insomnie: number | null
          logged_at: string
          notes: string | null
          sautes_humeur: number | null
          selected_symptoms: string[] | null
          symptom_scores: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bouffees_chaleur?: number | null
          created_at?: string
          fatigue?: number | null
          id?: string
          insomnie?: number | null
          logged_at?: string
          notes?: string | null
          sautes_humeur?: number | null
          selected_symptoms?: string[] | null
          symptom_scores?: Json | null
          user_id: string
        }
        Update: {
          bouffees_chaleur?: number | null
          created_at?: string
          fatigue?: number | null
          id?: string
          insomnie?: number | null
          logged_at?: string
          notes?: string | null
          sautes_humeur?: number | null
          selected_symptoms?: string[] | null
          symptom_scores?: Json | null
          user_id?: string
        }
        Relationships: []
      }
      user_habits: {
        Row: {
          active: boolean
          created_at: string
          goal: number
          habit_emoji: string | null
          habit_key: string
          habit_name: string
          habit_type: string
          id: string
          sort_order: number
          symptom_warning: string | null
          unit: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          goal?: number
          habit_emoji?: string | null
          habit_key: string
          habit_name: string
          habit_type?: string
          id?: string
          sort_order?: number
          symptom_warning?: string | null
          unit?: string | null
          user_id: string
        }
        Update: {
          active?: boolean
          created_at?: string
          goal?: number
          habit_emoji?: string | null
          habit_key?: string
          habit_name?: string
          habit_type?: string
          id?: string
          sort_order?: number
          symptom_warning?: string | null
          unit?: string | null
          user_id?: string
        }
        Relationships: []
      }
      weekly_reports: {
        Row: {
          created_at: string
          id: string
          report_data: Json | null
          report_text: string | null
          user_id: string
          week_end: string | null
          week_start: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          report_data?: Json | null
          report_text?: string | null
          user_id: string
          week_end?: string | null
          week_start: string
        }
        Update: {
          created_at?: string
          id?: string
          report_data?: Json | null
          report_text?: string | null
          user_id?: string
          week_end?: string | null
          week_start?: string
        }
        Relationships: []
      }
      weight_logs: {
        Row: {
          created_at: string
          goal_weight: number | null
          id: string
          logged_at: string
          user_id: string
          weight_kg: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          goal_weight?: number | null
          id?: string
          logged_at?: string
          user_id: string
          weight_kg: number
        }
        Update: {
          created_at?: string
          goal_weight?: number | null
          id?: string
          logged_at?: string
          user_id?: string
          weight_kg?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      f_unaccent: { Args: { "": string }; Returns: string }
      increment_api_usage: {
        Args: {
          p_function_name: string
          p_usage_date: string
          p_user_id: string
        }
        Returns: number
      }
      search_aliments_unaccent: {
        Args: { max_results?: number; search_term: string }
        Returns: {
          calcium_100g: number | null
          calories_100g: number | null
          fer_100g: number | null
          fibres_100g: number | null
          glucides_100g: number | null
          groupe: string | null
          id: number
          lipides_100g: number | null
          magnesium_100g: number | null
          nom: string | null
          omega3_total_100g: number | null
          phytoestrogenes_100mg: number | null
          potassium_100g: number | null
          proteines_100g: number | null
          vitamine_b12_100g: number | null
          vitamine_b6_100g: number | null
          vitamine_b9_100g: number | null
          vitamine_d_100g: number | null
          vitamine_e_100g: number | null
          vitamine_k_100g: number | null
          zinc_100g: number | null
        }[]
        SetofOptions: {
          from: "*"
          to: "aliments_ciqual"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      show_limit: { Args: Record<PropertyKey, never>; Returns: number }
      show_trgm: { Args: { "": string }; Returns: string[] }
      unaccent: { Args: { "": string }; Returns: string }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
