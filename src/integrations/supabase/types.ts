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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      challenges: {
        Row: {
          challenge_day: number
          created_at: string
          hidden_outcomes: Json
          id: string
          narrative: string
          options: Json
          session_id: string
          title: string
          urgency: string
        }
        Insert: {
          challenge_day: number
          created_at?: string
          hidden_outcomes: Json
          id?: string
          narrative: string
          options: Json
          session_id: string
          title: string
          urgency?: string
        }
        Update: {
          challenge_day?: number
          created_at?: string
          hidden_outcomes?: Json
          id?: string
          narrative?: string
          options?: Json
          session_id?: string
          title?: string
          urgency?: string
        }
        Relationships: [
          {
            foreignKeyName: "challenges_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "game_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "challenges_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "leaderboard_entries"
            referencedColumns: ["session_id"]
          },
        ]
      }
      decisions: {
        Row: {
          answer_classification: string | null
          cash_after: number | null
          challenge_id: string
          chosen_option_id: string
          created_at: string
          db_change: number
          feedback_narrative: string | null
          fv_change_percent: number
          id: string
          is_optimal: boolean
          reputation_after: number | null
          risk_after: number | null
          session_id: string
          stability_after: number | null
        }
        Insert: {
          answer_classification?: string | null
          cash_after?: number | null
          challenge_id: string
          chosen_option_id: string
          created_at?: string
          db_change: number
          feedback_narrative?: string | null
          fv_change_percent: number
          id?: string
          is_optimal?: boolean
          reputation_after?: number | null
          risk_after?: number | null
          session_id: string
          stability_after?: number | null
        }
        Update: {
          answer_classification?: string | null
          cash_after?: number | null
          challenge_id?: string
          chosen_option_id?: string
          created_at?: string
          db_change?: number
          feedback_narrative?: string | null
          fv_change_percent?: number
          id?: string
          is_optimal?: boolean
          reputation_after?: number | null
          risk_after?: number | null
          session_id?: string
          stability_after?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "decisions_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "challenges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "decisions_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "game_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "decisions_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "leaderboard_entries"
            referencedColumns: ["session_id"]
          },
        ]
      }
      game_sessions: {
        Row: {
          context_vector: Json
          correct_streak: number
          created_at: string
          current_day: number
          daily_points: number
          end_time: string | null
          financial_value: number
          id: string
          is_active: boolean
          reputation_score: number
          risk_level: number
          stability_score: number
          start_time: string
          updated_at: string
          user_id: string
          wrong_streak: number
        }
        Insert: {
          context_vector: Json
          correct_streak?: number
          created_at?: string
          current_day?: number
          daily_points?: number
          end_time?: string | null
          financial_value: number
          id?: string
          is_active?: boolean
          reputation_score?: number
          risk_level?: number
          stability_score?: number
          start_time?: string
          updated_at?: string
          user_id: string
          wrong_streak?: number
        }
        Update: {
          context_vector?: Json
          correct_streak?: number
          created_at?: string
          current_day?: number
          daily_points?: number
          end_time?: string | null
          financial_value?: number
          id?: string
          is_active?: boolean
          reputation_score?: number
          risk_level?: number
          stability_score?: number
          start_time?: string
          updated_at?: string
          user_id?: string
          wrong_streak?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string | null
          email: string
          id: string
          last_login_at: string | null
          lifetime_stats: Json | null
          user_id: string
        }
        Insert: {
          created_at?: string
          display_name?: string | null
          email: string
          id?: string
          last_login_at?: string | null
          lifetime_stats?: Json | null
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          email?: string
          id?: string
          last_login_at?: string | null
          lifetime_stats?: Json | null
          user_id?: string
        }
        Relationships: []
      }
      sir_models: {
        Row: {
          anonymization_hash: string
          challenge_data: Json
          context_data: Json
          id: number
          is_optimized: boolean
          performance_metrics: Json | null
          score_achieved: number
          timestamp_collected: string
        }
        Insert: {
          anonymization_hash: string
          challenge_data: Json
          context_data: Json
          id?: number
          is_optimized?: boolean
          performance_metrics?: Json | null
          score_achieved: number
          timestamp_collected?: string
        }
        Update: {
          anonymization_hash?: string
          challenge_data?: Json
          context_data?: Json
          id?: number
          is_optimized?: boolean
          performance_metrics?: Json | null
          score_achieved?: number
          timestamp_collected?: string
        }
        Relationships: []
      }
      survey_responses: {
        Row: {
          created_at: string
          difficulty_feedback: string | null
          favorite_aspect: string | null
          id: string
          improvement_suggestion: string | null
          satisfaction_rating: number
          session_id: string | null
          user_id: string
          would_recommend: boolean | null
        }
        Insert: {
          created_at?: string
          difficulty_feedback?: string | null
          favorite_aspect?: string | null
          id?: string
          improvement_suggestion?: string | null
          satisfaction_rating: number
          session_id?: string | null
          user_id: string
          would_recommend?: boolean | null
        }
        Update: {
          created_at?: string
          difficulty_feedback?: string | null
          favorite_aspect?: string | null
          id?: string
          improvement_suggestion?: string | null
          satisfaction_rating?: number
          session_id?: string | null
          user_id?: string
          would_recommend?: boolean | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      leaderboard_entries: {
        Row: {
          accuracy_percent: number | null
          country: string | null
          days_survived: number | null
          difficulty: string | null
          display_name: string | null
          end_time: string | null
          financial_value: number | null
          industry: string | null
          session_id: string | null
          total_decisions: number | null
        }
        Relationships: []
      }
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
