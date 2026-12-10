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
      announcements: {
        Row: {
          announcement_type: string
          created_at: string
          description: string
          event_date: string | null
          event_end_date: string | null
          family_id: string | null
          id: string
          is_active: boolean
          location: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          announcement_type?: string
          created_at?: string
          description: string
          event_date?: string | null
          event_end_date?: string | null
          family_id?: string | null
          id?: string
          is_active?: boolean
          location?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          announcement_type?: string
          created_at?: string
          description?: string
          event_date?: string | null
          event_end_date?: string | null
          family_id?: string | null
          id?: string
          is_active?: boolean
          location?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "announcements_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          role: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: []
      }
      families: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          motto: string | null
          name: string
          slug: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          motto?: string | null
          name: string
          slug: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          motto?: string | null
          name?: string
          slug?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      family_invites: {
        Row: {
          accepted_at: string | null
          accepted_by: string | null
          created_at: string
          email: string | null
          expires_at: string
          family_id: string
          family_member_id: string | null
          full_name: string
          id: string
          invited_by: string | null
          role: string
          status: string
          token: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          accepted_by?: string | null
          created_at?: string
          email?: string | null
          expires_at?: string
          family_id: string
          family_member_id?: string | null
          full_name: string
          id?: string
          invited_by?: string | null
          role?: string
          status?: string
          token?: string
        }
        Update: {
          accepted_at?: string | null
          accepted_by?: string | null
          created_at?: string
          email?: string | null
          expires_at?: string
          family_id?: string
          family_member_id?: string | null
          full_name?: string
          id?: string
          invited_by?: string | null
          role?: string
          status?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "family_invites_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "family_invites_family_member_id_fkey"
            columns: ["family_member_id"]
            isOneToOne: false
            referencedRelation: "family_members"
            referencedColumns: ["id"]
          },
        ]
      }
      family_members: {
        Row: {
          bio: string | null
          birth_day: number | null
          birth_month: number | null
          birth_year: string | null
          created_at: string
          death_year: string | null
          family_id: string
          full_name: string
          gender: string | null
          generation_level: number | null
          id: string
          is_deceased: boolean | null
          location: string | null
          nickname: string | null
          occupation: string | null
          parent_id: string | null
          sibling_order: number | null
          spouse_id: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          birth_day?: number | null
          birth_month?: number | null
          birth_year?: string | null
          created_at?: string
          death_year?: string | null
          family_id: string
          full_name: string
          gender?: string | null
          generation_level?: number | null
          id?: string
          is_deceased?: boolean | null
          location?: string | null
          nickname?: string | null
          occupation?: string | null
          parent_id?: string | null
          sibling_order?: number | null
          spouse_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          bio?: string | null
          birth_day?: number | null
          birth_month?: number | null
          birth_year?: string | null
          created_at?: string
          death_year?: string | null
          family_id?: string
          full_name?: string
          gender?: string | null
          generation_level?: number | null
          id?: string
          is_deceased?: boolean | null
          location?: string | null
          nickname?: string | null
          occupation?: string | null
          parent_id?: string | null
          sibling_order?: number | null
          spouse_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "family_members_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "family_members_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "family_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "family_members_spouse_id_fkey"
            columns: ["spouse_id"]
            isOneToOne: false
            referencedRelation: "family_members"
            referencedColumns: ["id"]
          },
        ]
      }
      family_requests: {
        Row: {
          contact_email: string
          created_at: string
          family_id: string | null
          family_name: string
          founder_name: string
          id: string
          message: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          contact_email: string
          created_at?: string
          family_id?: string | null
          family_name: string
          founder_name: string
          id?: string
          message?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
        }
        Update: {
          contact_email?: string
          created_at?: string
          family_id?: string | null
          family_name?: string
          founder_name?: string
          id?: string
          message?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "family_requests_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
        ]
      }
      game_challenges: {
        Row: {
          created_at: string
          family_id: string | null
          game_key: string
          host_id: string
          host_name: string
          id: string
          max_players: number
          player_ids: string[]
          players: NonNullable<Json>
          state: NonNullable<Json>
          status: string
          turn_index: number
          updated_at: string
          winner_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          family_id?: string | null
          game_key: string
          host_id: string
          host_name: string
          id?: string
          max_players?: number
          player_ids?: string[]
          players?: NonNullable<Json>
          state?: NonNullable<Json>
          status?: string
          turn_index?: number
          updated_at?: string
          winner_id?: string | null
        }
        Update: {
          created_at?: string
          family_id?: string | null
          game_key?: string
          host_id?: string
          host_name?: string
          id?: string
          max_players?: number
          player_ids?: string[]
          players?: NonNullable<Json>
          state?: NonNullable<Json>
          status?: string
          turn_index?: number
          updated_at?: string
          winner_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "game_challenges_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
        ]
      }
      game_scores: {
        Row: {
          created_at: string
          family_id: string | null
          game_key: string
          game_title: string
          id: string
          level: number
          player_name: string
          points: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          family_id?: string | null
          game_key: string
          game_title: string
          id?: string
          level?: number
          player_name?: string
          points?: number
          user_id: string
        }
        Update: {
          created_at?: string
          family_id?: string | null
          game_key?: string
          game_title?: string
          id?: string
          level?: number
          player_name?: string
          points?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "game_scores_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
        ]
      }
      hymns: {
        Row: {
          author: string | null
          created_at: string
          hymn_book: string
          hymn_number: number
          id: string
          language: string
          lyrics: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          created_at?: string
          hymn_book?: string
          hymn_number: number
          id?: string
          language?: string
          lyrics: string
          title: string
          updated_at?: string
        }
        Update: {
          author?: string | null
          created_at?: string
          hymn_book?: string
          hymn_number?: number
          id?: string
          language?: string
          lyrics?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      login_activity: {
        Row: {
          created_at: string
          event: string
          family_id: string | null
          full_name: string | null
          id: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event?: string
          family_id?: string | null
          full_name?: string | null
          id?: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          event?: string
          family_id?: string | null
          full_name?: string | null
          id?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "login_activity_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
        ]
      }
      media_uploads: {
        Row: {
          caption: string | null
          category: string
          created_at: string
          family_id: string | null
          file_name: string
          file_size: number | null
          file_type: string
          id: string
          storage_path: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          category: string
          created_at?: string
          family_id?: string | null
          file_name: string
          file_size?: number | null
          file_type: string
          id?: string
          storage_path: string
          user_id: string
        }
        Update: {
          caption?: string | null
          category?: string
          created_at?: string
          family_id?: string | null
          file_name?: string
          file_size?: number | null
          file_type?: string
          id?: string
          storage_path?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "media_uploads_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
        ]
      }
      pending_platform_admins: {
        Row: {
          created_at: string
          email: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
        }
        Update: {
          created_at?: string
          email?: string
        }
        Relationships: []
      }
      platform_admins: {
        Row: {
          created_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          birth_day: number | null
          birth_month: number | null
          birth_year: number | null
          contribution_points: number | null
          created_at: string
          family_branch: string | null
          family_id: string | null
          family_member_id: string | null
          full_name: string
          generation: string | null
          id: string
          location: string | null
          occupation: string | null
          phone_number: string | null
          services: string[] | null
          social_links: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          birth_day?: number | null
          birth_month?: number | null
          birth_year?: number | null
          contribution_points?: number | null
          created_at?: string
          family_branch?: string | null
          family_id?: string | null
          family_member_id?: string | null
          full_name: string
          generation?: string | null
          id?: string
          location?: string | null
          occupation?: string | null
          phone_number?: string | null
          services?: string[] | null
          social_links?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          birth_day?: number | null
          birth_month?: number | null
          birth_year?: number | null
          contribution_points?: number | null
          created_at?: string
          family_branch?: string | null
          family_id?: string | null
          family_member_id?: string | null
          full_name?: string
          generation?: string | null
          id?: string
          location?: string | null
          occupation?: string | null
          phone_number?: string | null
          services?: string[] | null
          social_links?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_family_member_id_fkey"
            columns: ["family_member_id"]
            isOneToOne: false
            referencedRelation: "family_members"
            referencedColumns: ["id"]
          },
        ]
      }
      scripture_content: {
        Row: {
          book_id: string
          chapter_number: number | null
          content: string
          created_at: string
          id: string
          section_title: string | null
          verse_number: number | null
        }
        ComputedFields: never
        Insert: {
          book_id: string
          chapter_number?: number | null
          content: string
          created_at?: string
          id?: string
          section_title?: string | null
          verse_number?: number | null
        }
        Update: {
          book_id?: string
          chapter_number?: number | null
          content?: string
          created_at?: string
          id?: string
          section_title?: string | null
          verse_number?: number | null
        }
        Relationships: []
      }
      tales: {
        Row: {
          category: string | null
          content: string
          created_at: string
          family_id: string | null
          id: string
          is_published: boolean | null
          related_member_id: string | null
          title: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          content: string
          created_at?: string
          family_id?: string | null
          id?: string
          is_published?: boolean | null
          related_member_id?: string | null
          title: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          category?: string | null
          content?: string
          created_at?: string
          family_id?: string | null
          id?: string
          is_published?: boolean | null
          related_member_id?: string | null
          title?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tales_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tales_related_member_id_fkey"
            columns: ["related_member_id"]
            isOneToOne: false
            referencedRelation: "family_members"
            referencedColumns: ["id"]
          },
        ]
      }
      user_progress: {
        Row: {
          created_at: string
          family_id: string | null
          game_state: NonNullable<Json>
          last_label: string | null
          last_route: string | null
          last_seen_at: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          family_id?: string | null
          game_state?: NonNullable<Json>
          last_label?: string | null
          last_route?: string | null
          last_seen_at?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          family_id?: string | null
          game_state?: NonNullable<Json>
          last_label?: string | null
          last_route?: string | null
          last_seen_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_progress_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          family_id: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          family_id?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          family_id?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_family_id_fkey"
            columns: ["family_id"]
            isOneToOne: false
            referencedRelation: "families"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      accept_family_invite: { Args: { _token: string }; Returns: Json }
      claim_family_member: { Args: { _member_id: string }; Returns: Json }
      current_family_id: { Args: Record<PropertyKey, never>; Returns: string }
      family_activity_report: {
        Args: Record<PropertyKey, never>
        Returns: {
          avatar_url: string
          full_name: string
          last_login: string
          login_count: number
          user_id: string
        }[]
      }
      get_invite_details: {
        Args: { _token: string }
        Returns: {
          email: string
          family_name: string
          full_name: string
          role: string
          valid: boolean
        }[]
      }
      get_my_phone_number: { Args: Record<PropertyKey, never>; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_family_admin: { Args: { _family_id: string }; Returns: boolean }
      is_platform_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      list_family_names: {
        Args: Record<PropertyKey, never>
        Returns: {
          birth_year: string
          full_name: string
          gender: string
          generation_level: number
          id: string
        }[]
      }
      my_family: {
        Args: Record<PropertyKey, never>
        Returns: {
          family_id: string
          family_name: string
          is_admin: boolean
          is_platform_admin: boolean
          motto: string
          status: string
        }[]
      }
      record_login: { Args: { _user_agent?: string }; Returns: undefined }
      signup_family_names: {
        Args: Record<PropertyKey, never>
        Returns: {
          full_name: string
          gender: string
          id: string
          taken: boolean
        }[]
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
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
