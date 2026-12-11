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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      agh_config_audit_events: {
        Row: {
          actor_user_id: string | null
          approval_status: string | null
          created_at: string
          entity_id: string
          entity_type: string
          event_type: string
          id: string
          new_value: Json | null
          previous_value: Json | null
          reason: string | null
          version_activated: string | null
        }
        ComputedFields: never
        Insert: {
          actor_user_id?: string | null
          approval_status?: string | null
          created_at?: string
          entity_id: string
          entity_type: string
          event_type: string
          id?: string
          new_value?: Json | null
          previous_value?: Json | null
          reason?: string | null
          version_activated?: string | null
        }
        Update: {
          actor_user_id?: string | null
          approval_status?: string | null
          created_at?: string
          entity_id?: string
          entity_type?: string
          event_type?: string
          id?: string
          new_value?: Json | null
          previous_value?: Json | null
          reason?: string | null
          version_activated?: string | null
        }
        Relationships: []
      }
      agh_handoff_batches: {
        Row: {
          approved_by: string | null
          approved_by_label: string | null
          approved_count: number
          batch_kind: string
          business_date_ct: string | null
          created_at: string
          discovered_by: string | null
          discovered_by_label: string | null
          discovery_profile_ids: string[]
          drafted_by: string | null
          drafted_by_label: string | null
          drafted_count: number
          id: string
          notes: string | null
          opportunity_count: number
          payload: NonNullable<Json>
          placement_checked_by: string | null
          placement_checked_by_label: string | null
          queue_state: string
          raw_count: number
          record_count: number
          rejected_by: string | null
          rejected_by_label: string | null
          rejected_count: number
          response_checked_by: string | null
          response_checked_by_label: string | null
          response_count: number
          reviewed_by: string | null
          reviewed_by_label: string | null
          sent_by: string | null
          sent_by_label: string | null
          song_dna_version_id: string | null
          source_evidence_summary: string | null
          station_run_id: string | null
          submitted_count: number
          track_id: string | null
          updated_at: string
          upstream_batch_id: string | null
          verified_by: string | null
          verified_by_label: string | null
          verified_count: number
        }
        ComputedFields: never
        Insert: {
          approved_by?: string | null
          approved_by_label?: string | null
          approved_count?: number
          batch_kind?: string
          business_date_ct?: string | null
          created_at?: string
          discovered_by?: string | null
          discovered_by_label?: string | null
          discovery_profile_ids?: string[]
          drafted_by?: string | null
          drafted_by_label?: string | null
          drafted_count?: number
          id?: string
          notes?: string | null
          opportunity_count?: number
          payload?: NonNullable<Json>
          placement_checked_by?: string | null
          placement_checked_by_label?: string | null
          queue_state?: string
          raw_count?: number
          record_count?: number
          rejected_by?: string | null
          rejected_by_label?: string | null
          rejected_count?: number
          response_checked_by?: string | null
          response_checked_by_label?: string | null
          response_count?: number
          reviewed_by?: string | null
          reviewed_by_label?: string | null
          sent_by?: string | null
          sent_by_label?: string | null
          song_dna_version_id?: string | null
          source_evidence_summary?: string | null
          station_run_id?: string | null
          submitted_count?: number
          track_id?: string | null
          updated_at?: string
          upstream_batch_id?: string | null
          verified_by?: string | null
          verified_by_label?: string | null
          verified_count?: number
        }
        Update: {
          approved_by?: string | null
          approved_by_label?: string | null
          approved_count?: number
          batch_kind?: string
          business_date_ct?: string | null
          created_at?: string
          discovered_by?: string | null
          discovered_by_label?: string | null
          discovery_profile_ids?: string[]
          drafted_by?: string | null
          drafted_by_label?: string | null
          drafted_count?: number
          id?: string
          notes?: string | null
          opportunity_count?: number
          payload?: NonNullable<Json>
          placement_checked_by?: string | null
          placement_checked_by_label?: string | null
          queue_state?: string
          raw_count?: number
          record_count?: number
          rejected_by?: string | null
          rejected_by_label?: string | null
          rejected_count?: number
          response_checked_by?: string | null
          response_checked_by_label?: string | null
          response_count?: number
          reviewed_by?: string | null
          reviewed_by_label?: string | null
          sent_by?: string | null
          sent_by_label?: string | null
          song_dna_version_id?: string | null
          source_evidence_summary?: string | null
          station_run_id?: string | null
          submitted_count?: number
          track_id?: string | null
          updated_at?: string
          upstream_batch_id?: string | null
          verified_by?: string | null
          verified_by_label?: string | null
          verified_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "agh_handoff_batches_song_dna_fkey"
            columns: ["song_dna_version_id"]
            isOneToOne: false
            referencedRelation: "song_dna_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agh_handoff_batches_station_run_id_fkey"
            columns: ["station_run_id"]
            isOneToOne: false
            referencedRelation: "daily_ops_station_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agh_handoff_batches_track_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agh_handoff_batches_upstream_batch_id_fkey"
            columns: ["upstream_batch_id"]
            isOneToOne: false
            referencedRelation: "agh_handoff_batches"
            referencedColumns: ["id"]
          },
        ]
      }
      agh_handoff_records: {
        Row: {
          approved_by: string | null
          approved_by_label: string | null
          batch_id: string
          created_at: string
          dedupe_key: string | null
          discovered_by: string | null
          discovered_by_label: string | null
          drafted_by: string | null
          drafted_by_label: string | null
          id: string
          manual_submit_channel: string | null
          manual_submit_result: string | null
          outreach_draft_id: string | null
          packet: NonNullable<Json>
          playlist_target_id: string | null
          queue_state: string
          record_kind: string
          rejected_by: string | null
          rejected_by_label: string | null
          rejection_reason: string | null
          reviewed_by: string | null
          reviewed_by_label: string | null
          song_dna_version_id: string | null
          submission_channel: string | null
          submitted_at: string | null
          submitted_by: string | null
          submitted_by_label: string | null
          sync_opportunity_id: string | null
          sync_target_id: string | null
          track_id: string | null
          updated_at: string
          verified_by: string | null
          verified_by_label: string | null
        }
        ComputedFields: never
        Insert: {
          approved_by?: string | null
          approved_by_label?: string | null
          batch_id: string
          created_at?: string
          dedupe_key?: string | null
          discovered_by?: string | null
          discovered_by_label?: string | null
          drafted_by?: string | null
          drafted_by_label?: string | null
          id?: string
          manual_submit_channel?: string | null
          manual_submit_result?: string | null
          outreach_draft_id?: string | null
          packet?: NonNullable<Json>
          playlist_target_id?: string | null
          queue_state?: string
          record_kind?: string
          rejected_by?: string | null
          rejected_by_label?: string | null
          rejection_reason?: string | null
          reviewed_by?: string | null
          reviewed_by_label?: string | null
          song_dna_version_id?: string | null
          submission_channel?: string | null
          submitted_at?: string | null
          submitted_by?: string | null
          submitted_by_label?: string | null
          sync_opportunity_id?: string | null
          sync_target_id?: string | null
          track_id?: string | null
          updated_at?: string
          verified_by?: string | null
          verified_by_label?: string | null
        }
        Update: {
          approved_by?: string | null
          approved_by_label?: string | null
          batch_id?: string
          created_at?: string
          dedupe_key?: string | null
          discovered_by?: string | null
          discovered_by_label?: string | null
          drafted_by?: string | null
          drafted_by_label?: string | null
          id?: string
          manual_submit_channel?: string | null
          manual_submit_result?: string | null
          outreach_draft_id?: string | null
          packet?: NonNullable<Json>
          playlist_target_id?: string | null
          queue_state?: string
          record_kind?: string
          rejected_by?: string | null
          rejected_by_label?: string | null
          rejection_reason?: string | null
          reviewed_by?: string | null
          reviewed_by_label?: string | null
          song_dna_version_id?: string | null
          submission_channel?: string | null
          submitted_at?: string | null
          submitted_by?: string | null
          submitted_by_label?: string | null
          sync_opportunity_id?: string | null
          sync_target_id?: string | null
          track_id?: string | null
          updated_at?: string
          verified_by?: string | null
          verified_by_label?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agh_handoff_records_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "agh_handoff_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agh_handoff_records_playlist_target_fkey"
            columns: ["playlist_target_id"]
            isOneToOne: false
            referencedRelation: "playlist_targets"
            referencedColumns: ["playlist_id"]
          },
          {
            foreignKeyName: "agh_handoff_records_song_dna_fkey"
            columns: ["song_dna_version_id"]
            isOneToOne: false
            referencedRelation: "song_dna_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agh_handoff_records_sync_opportunity_fkey"
            columns: ["sync_opportunity_id"]
            isOneToOne: false
            referencedRelation: "sync_research_opportunities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agh_handoff_records_sync_target_fkey"
            columns: ["sync_target_id"]
            isOneToOne: false
            referencedRelation: "sync_research_targets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agh_handoff_records_track_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      agh_manual_submission_receipts: {
        Row: {
          actor: string
          created_at: string
          evidence: NonNullable<Json>
          handoff_record_id: string
          id: string
          pitch_log_id: string
        }
        ComputedFields: never
        Insert: {
          actor: string
          created_at?: string
          evidence: NonNullable<Json>
          handoff_record_id: string
          id?: string
          pitch_log_id: string
        }
        Update: {
          actor?: string
          created_at?: string
          evidence?: NonNullable<Json>
          handoff_record_id?: string
          id?: string
          pitch_log_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agh_manual_submission_receipts_handoff_record_id_fkey"
            columns: ["handoff_record_id"]
            isOneToOne: true
            referencedRelation: "agh_handoff_records"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agh_manual_submission_receipts_handoff_record_id_fkey"
            columns: ["handoff_record_id"]
            isOneToOne: true
            referencedRelation: "agh_paid_for_fendi_queue"
            referencedColumns: ["handoff_record_id"]
          },
          {
            foreignKeyName: "agh_manual_submission_receipts_pitch_log_id_fkey"
            columns: ["pitch_log_id"]
            isOneToOne: true
            referencedRelation: "pitch_log"
            referencedColumns: ["id"]
          },
        ]
      }
      agh_mcp_oauth_clients: {
        Row: {
          client_id: string
          client_name: string | null
          client_secret_hash: string | null
          created_at: string
          grant_types: string[]
          redirect_uris: string[]
          token_endpoint_auth_method: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          client_name?: string | null
          client_secret_hash?: string | null
          created_at?: string
          grant_types?: string[]
          redirect_uris?: string[]
          token_endpoint_auth_method?: string
        }
        Update: {
          client_id?: string
          client_name?: string | null
          client_secret_hash?: string | null
          created_at?: string
          grant_types?: string[]
          redirect_uris?: string[]
          token_endpoint_auth_method?: string
        }
        Relationships: []
      }
      agh_mcp_oauth_codes: {
        Row: {
          authorized_by_user_id: string | null
          client_id: string
          code_challenge: string
          code_challenge_method: string
          code_hash: string
          created_at: string
          expires_at: string
          redirect_uri: string
          scope: string
        }
        ComputedFields: never
        Insert: {
          authorized_by_user_id?: string | null
          client_id: string
          code_challenge: string
          code_challenge_method?: string
          code_hash: string
          created_at?: string
          expires_at: string
          redirect_uri: string
          scope?: string
        }
        Update: {
          authorized_by_user_id?: string | null
          client_id?: string
          code_challenge?: string
          code_challenge_method?: string
          code_hash?: string
          created_at?: string
          expires_at?: string
          redirect_uri?: string
          scope?: string
        }
        Relationships: [
          {
            foreignKeyName: "agh_mcp_oauth_codes_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "agh_mcp_oauth_clients"
            referencedColumns: ["client_id"]
          },
        ]
      }
      agh_mcp_oauth_tokens: {
        Row: {
          actor_kind: string
          authorized_by_user_id: string | null
          client_id: string
          created_at: string
          expires_at: string
          refresh_expires_at: string | null
          refresh_token_hash: string | null
          revoked_at: string | null
          scope: string
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          actor_kind?: string
          authorized_by_user_id?: string | null
          client_id: string
          created_at?: string
          expires_at: string
          refresh_expires_at?: string | null
          refresh_token_hash?: string | null
          revoked_at?: string | null
          scope?: string
          token_hash: string
        }
        Update: {
          actor_kind?: string
          authorized_by_user_id?: string | null
          client_id?: string
          created_at?: string
          expires_at?: string
          refresh_expires_at?: string | null
          refresh_token_hash?: string | null
          revoked_at?: string | null
          scope?: string
          token_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "agh_mcp_oauth_tokens_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "agh_mcp_oauth_clients"
            referencedColumns: ["client_id"]
          },
        ]
      }
      agh_pitch_response_events: {
        Row: {
          actor: string
          applied_change: NonNullable<Json>
          created_at: string
          id: string
          pitch_log_id: string
          previous_value: NonNullable<Json>
          requested_change: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          actor: string
          applied_change: NonNullable<Json>
          created_at?: string
          id?: string
          pitch_log_id: string
          previous_value: NonNullable<Json>
          requested_change: NonNullable<Json>
        }
        Update: {
          actor?: string
          applied_change?: NonNullable<Json>
          created_at?: string
          id?: string
          pitch_log_id?: string
          previous_value?: NonNullable<Json>
          requested_change?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "agh_pitch_response_events_pitch_log_id_fkey"
            columns: ["pitch_log_id"]
            isOneToOne: false
            referencedRelation: "pitch_log"
            referencedColumns: ["id"]
          },
        ]
      }
      agh_playlist_candidate_evaluations: {
        Row: {
          attempts: number
          business_date_ct: string
          created_target: boolean
          discovered_by: string
          first_seen_at: string
          id: string
          identity_key: string
          last_seen_at: string
          outcome: string
          playlist_target_id: string | null
          reason_code: string | null
          track_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          business_date_ct: string
          created_target?: boolean
          discovered_by?: string
          first_seen_at?: string
          id?: string
          identity_key: string
          last_seen_at?: string
          outcome: string
          playlist_target_id?: string | null
          reason_code?: string | null
          track_id: string
        }
        Update: {
          attempts?: number
          business_date_ct?: string
          created_target?: boolean
          discovered_by?: string
          first_seen_at?: string
          id?: string
          identity_key?: string
          last_seen_at?: string
          outcome?: string
          playlist_target_id?: string | null
          reason_code?: string | null
          track_id?: string
        }
        Relationships: []
      }
      agh_playlist_identity_map: {
        Row: {
          canonical_key: string
          normalized_id: string
        }
        ComputedFields: never
        Insert: {
          canonical_key: string
          normalized_id: string
        }
        Update: {
          canonical_key?: string
          normalized_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agh_playlist_identity_map_canonical_key_fkey"
            columns: ["canonical_key"]
            isOneToOne: false
            referencedRelation: "playlist_targets"
            referencedColumns: ["playlist_id"]
          },
        ]
      }
      agh_route_fetch_outcomes: {
        Row: {
          created_at: string
          disposition: string
          evidence_summary: string | null
          failure_code: string
          fetched_at: string
          http_status: number | null
          id: string
          playlist_id: string | null
          route_url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          disposition: string
          evidence_summary?: string | null
          failure_code: string
          fetched_at: string
          http_status?: number | null
          id?: string
          playlist_id?: string | null
          route_url: string
        }
        Update: {
          created_at?: string
          disposition?: string
          evidence_summary?: string | null
          failure_code?: string
          fetched_at?: string
          http_status?: number | null
          id?: string
          playlist_id?: string | null
          route_url?: string
        }
        Relationships: []
      }
      analytics_snapshots: {
        Row: {
          chartmetric_rank: number | null
          fb_followers: number | null
          id: string
          ig_followers: number | null
          metadata: Json | null
          monthly_listeners: number | null
          pandora_listeners: number | null
          playlist_count: number | null
          playlist_reach: number | null
          secondary_market: string | null
          shazams: number | null
          snapshot_at: string
          soundcloud_followers: number | null
          soundcloud_plays: number | null
          spotify_followers: number | null
          tiktok_views: number | null
          top_market: string | null
          user_id: string
          x_followers: number | null
          youtube_subscribers: number | null
          youtube_views: number | null
        }
        ComputedFields: never
        Insert: {
          chartmetric_rank?: number | null
          fb_followers?: number | null
          id?: string
          ig_followers?: number | null
          metadata?: Json | null
          monthly_listeners?: number | null
          pandora_listeners?: number | null
          playlist_count?: number | null
          playlist_reach?: number | null
          secondary_market?: string | null
          shazams?: number | null
          snapshot_at?: string
          soundcloud_followers?: number | null
          soundcloud_plays?: number | null
          spotify_followers?: number | null
          tiktok_views?: number | null
          top_market?: string | null
          user_id: string
          x_followers?: number | null
          youtube_subscribers?: number | null
          youtube_views?: number | null
        }
        Update: {
          chartmetric_rank?: number | null
          fb_followers?: number | null
          id?: string
          ig_followers?: number | null
          metadata?: Json | null
          monthly_listeners?: number | null
          pandora_listeners?: number | null
          playlist_count?: number | null
          playlist_reach?: number | null
          secondary_market?: string | null
          shazams?: number | null
          snapshot_at?: string
          soundcloud_followers?: number | null
          soundcloud_plays?: number | null
          spotify_followers?: number | null
          tiktok_views?: number | null
          top_market?: string | null
          user_id?: string
          x_followers?: number | null
          youtube_subscribers?: number | null
          youtube_views?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "analytics_snapshots_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      apple_city_spins: {
        Row: {
          area_name: string | null
          artist_id: string
          captured_at: string
          city: string | null
          country_code: string | null
          geo_id: string | null
          has_spins_data: boolean | null
          id: string
          latitude: number | null
          longitude: number | null
          metadata: Json | null
          snapshot_week: string
          spins_total: number | null
        }
        ComputedFields: never
        Insert: {
          area_name?: string | null
          artist_id: string
          captured_at?: string
          city?: string | null
          country_code?: string | null
          geo_id?: string | null
          has_spins_data?: boolean | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          metadata?: Json | null
          snapshot_week: string
          spins_total?: number | null
        }
        Update: {
          area_name?: string | null
          artist_id?: string
          captured_at?: string
          city?: string | null
          country_code?: string | null
          geo_id?: string | null
          has_spins_data?: boolean | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          metadata?: Json | null
          snapshot_week?: string
          spins_total?: number | null
        }
        Relationships: []
      }
      apple_station_plays: {
        Row: {
          area_name: string | null
          artist_id: string
          band: string | null
          captured_at: string
          city: string | null
          country_code: string | null
          frequency: string | null
          geo_id: string | null
          id: string
          latitude: number | null
          longitude: number | null
          metadata: Json | null
          period_end: string | null
          period_start: string | null
          snapshot_week: string
          song_id: string
          song_name: string | null
          spins_total: number
          station_call_sign: string | null
          station_id: string
          timezone: string | null
        }
        ComputedFields: never
        Insert: {
          area_name?: string | null
          artist_id: string
          band?: string | null
          captured_at?: string
          city?: string | null
          country_code?: string | null
          frequency?: string | null
          geo_id?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          metadata?: Json | null
          period_end?: string | null
          period_start?: string | null
          snapshot_week: string
          song_id: string
          song_name?: string | null
          spins_total?: number
          station_call_sign?: string | null
          station_id: string
          timezone?: string | null
        }
        Update: {
          area_name?: string | null
          artist_id?: string
          band?: string | null
          captured_at?: string
          city?: string | null
          country_code?: string | null
          frequency?: string | null
          geo_id?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          metadata?: Json | null
          period_end?: string | null
          period_start?: string | null
          snapshot_week?: string
          song_id?: string
          song_name?: string | null
          spins_total?: number
          station_call_sign?: string | null
          station_id?: string
          timezone?: string | null
        }
        Relationships: []
      }
      artist_config: {
        Row: {
          id: string
          key: string
          updated_at: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          id?: string
          key: string
          updated_at?: string | null
          value: NonNullable<Json>
        }
        Update: {
          id?: string
          key?: string
          updated_at?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      categories: {
        Row: {
          created_at: string
          description: string | null
          family: string
          id: string
          label: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          family?: string
          id?: string
          label: string
          slug: string
        }
        Update: {
          created_at?: string
          description?: string | null
          family?: string
          id?: string
          label?: string
          slug?: string
        }
        Relationships: []
      }
      daily_ops_station_runs: {
        Row: {
          actor_kind: string
          actor_label: string
          actor_user_id: string | null
          business_date_ct: string
          completed_at: string | null
          completed_by: string | null
          completed_by_label: string | null
          created_at: string
          dependency_failure: string | null
          drafts_created: number
          duplicates: number
          error_summary: string | null
          id: string
          input_batch_id: string | null
          last_resumed_at: string | null
          last_resumed_by: string | null
          last_resumed_by_label: string | null
          metrics: NonNullable<Json>
          output_batch_id: string | null
          owner_kind: string | null
          raw_discoveries: number
          rejected_blocked: NonNullable<Json>
          required_upstream_queue_state: string | null
          run_key: string
          saturation_indicators: NonNullable<Json>
          shortfall_reason: string | null
          started_at: string
          station_id: string
          status: string
          unique_discoveries: number
          updated_at: string
          upstream_run_id: string | null
          upstream_station_id: string | null
          verified_targets: number
        }
        ComputedFields: never
        Insert: {
          actor_kind: string
          actor_label: string
          actor_user_id?: string | null
          business_date_ct: string
          completed_at?: string | null
          completed_by?: string | null
          completed_by_label?: string | null
          created_at?: string
          dependency_failure?: string | null
          drafts_created?: number
          duplicates?: number
          error_summary?: string | null
          id?: string
          input_batch_id?: string | null
          last_resumed_at?: string | null
          last_resumed_by?: string | null
          last_resumed_by_label?: string | null
          metrics?: NonNullable<Json>
          output_batch_id?: string | null
          owner_kind?: string | null
          raw_discoveries?: number
          rejected_blocked?: NonNullable<Json>
          required_upstream_queue_state?: string | null
          run_key?: string
          saturation_indicators?: NonNullable<Json>
          shortfall_reason?: string | null
          started_at?: string
          station_id: string
          status?: string
          unique_discoveries?: number
          updated_at?: string
          upstream_run_id?: string | null
          upstream_station_id?: string | null
          verified_targets?: number
        }
        Update: {
          actor_kind?: string
          actor_label?: string
          actor_user_id?: string | null
          business_date_ct?: string
          completed_at?: string | null
          completed_by?: string | null
          completed_by_label?: string | null
          created_at?: string
          dependency_failure?: string | null
          drafts_created?: number
          duplicates?: number
          error_summary?: string | null
          id?: string
          input_batch_id?: string | null
          last_resumed_at?: string | null
          last_resumed_by?: string | null
          last_resumed_by_label?: string | null
          metrics?: NonNullable<Json>
          output_batch_id?: string | null
          owner_kind?: string | null
          raw_discoveries?: number
          rejected_blocked?: NonNullable<Json>
          required_upstream_queue_state?: string | null
          run_key?: string
          saturation_indicators?: NonNullable<Json>
          shortfall_reason?: string | null
          started_at?: string
          station_id?: string
          status?: string
          unique_discoveries?: number
          updated_at?: string
          upstream_run_id?: string | null
          upstream_station_id?: string | null
          verified_targets?: number
        }
        Relationships: [
          {
            foreignKeyName: "daily_ops_station_runs_input_batch_fkey"
            columns: ["input_batch_id"]
            isOneToOne: false
            referencedRelation: "agh_handoff_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "daily_ops_station_runs_output_batch_fkey"
            columns: ["output_batch_id"]
            isOneToOne: false
            referencedRelation: "agh_handoff_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "daily_ops_station_runs_upstream_run_id_fkey"
            columns: ["upstream_run_id"]
            isOneToOne: false
            referencedRelation: "daily_ops_station_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      discovery_profile_audit_events: {
        Row: {
          actor_user_id: string | null
          created_at: string
          discovery_profile_id: string
          event_type: string
          id: string
          new_value: Json | null
          previous_value: Json | null
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          actor_user_id?: string | null
          created_at?: string
          discovery_profile_id: string
          event_type: string
          id?: string
          new_value?: Json | null
          previous_value?: Json | null
          reason?: string | null
        }
        Update: {
          actor_user_id?: string | null
          created_at?: string
          discovery_profile_id?: string
          event_type?: string
          id?: string
          new_value?: Json | null
          previous_value?: Json | null
          reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "discovery_profile_audit_events_discovery_profile_id_fkey"
            columns: ["discovery_profile_id"]
            isOneToOne: false
            referencedRelation: "discovery_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      discovery_profiles: {
        Row: {
          allocation_share: number | null
          approval_status: string
          approved_at: string | null
          approved_by: string | null
          approved_lanes: string[]
          category_ids: string[]
          compatible_target_category_slugs: string[]
          created_at: string
          curator_keywords: string[]
          dedupe_key_fields: string[]
          discovery_yield: NonNullable<Json>
          editor_user_id: string | null
          excluded_lanes: string[]
          excluded_search_terms: string[]
          genre_family: string | null
          id: string
          included_search_terms: string[]
          is_active: boolean
          label: string
          languages: string[]
          markets: string[]
          matching_expression: string | null
          negative_terms: string[]
          playlist_keywords: string[]
          prior_query_cooldown_hours: number
          profile_key: string
          query_rotation: NonNullable<Json>
          query_templates: string[]
          reference_artists: string[]
          results_per_query: number
          saturation_history: NonNullable<Json>
          search_weight: number
          source_domains: string[]
          source_types: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          allocation_share?: number | null
          approval_status?: string
          approved_at?: string | null
          approved_by?: string | null
          approved_lanes?: string[]
          category_ids?: string[]
          compatible_target_category_slugs?: string[]
          created_at?: string
          curator_keywords?: string[]
          dedupe_key_fields?: string[]
          discovery_yield?: NonNullable<Json>
          editor_user_id?: string | null
          excluded_lanes?: string[]
          excluded_search_terms?: string[]
          genre_family?: string | null
          id?: string
          included_search_terms?: string[]
          is_active?: boolean
          label: string
          languages?: string[]
          markets?: string[]
          matching_expression?: string | null
          negative_terms?: string[]
          playlist_keywords?: string[]
          prior_query_cooldown_hours?: number
          profile_key: string
          query_rotation?: NonNullable<Json>
          query_templates?: string[]
          reference_artists?: string[]
          results_per_query?: number
          saturation_history?: NonNullable<Json>
          search_weight?: number
          source_domains?: string[]
          source_types?: string[]
          updated_at?: string
        }
        Update: {
          allocation_share?: number | null
          approval_status?: string
          approved_at?: string | null
          approved_by?: string | null
          approved_lanes?: string[]
          category_ids?: string[]
          compatible_target_category_slugs?: string[]
          created_at?: string
          curator_keywords?: string[]
          dedupe_key_fields?: string[]
          discovery_yield?: NonNullable<Json>
          editor_user_id?: string | null
          excluded_lanes?: string[]
          excluded_search_terms?: string[]
          genre_family?: string | null
          id?: string
          included_search_terms?: string[]
          is_active?: boolean
          label?: string
          languages?: string[]
          markets?: string[]
          matching_expression?: string | null
          negative_terms?: string[]
          playlist_keywords?: string[]
          prior_query_cooldown_hours?: number
          profile_key?: string
          query_rotation?: NonNullable<Json>
          query_templates?: string[]
          reference_artists?: string[]
          results_per_query?: number
          saturation_history?: NonNullable<Json>
          search_weight?: number
          source_domains?: string[]
          source_types?: string[]
          updated_at?: string
        }
        Relationships: []
      }
      discovery_saturation_log: {
        Row: {
          business_date_ct: string
          created_at: string
          discovery_profile_id: string | null
          id: string
          notes: string | null
          query_key: string
          raw_results: number
          recorded_by: string | null
          saturated: boolean
          source_domain: string | null
          unique_results: number
        }
        ComputedFields: never
        Insert: {
          business_date_ct: string
          created_at?: string
          discovery_profile_id?: string | null
          id?: string
          notes?: string | null
          query_key: string
          raw_results?: number
          recorded_by?: string | null
          saturated?: boolean
          source_domain?: string | null
          unique_results?: number
        }
        Update: {
          business_date_ct?: string
          created_at?: string
          discovery_profile_id?: string | null
          id?: string
          notes?: string | null
          query_key?: string
          raw_results?: number
          recorded_by?: string | null
          saturated?: boolean
          source_domain?: string | null
          unique_results?: number
        }
        Relationships: [
          {
            foreignKeyName: "discovery_saturation_log_discovery_profile_id_fkey"
            columns: ["discovery_profile_id"]
            isOneToOne: false
            referencedRelation: "discovery_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      domain_blocklist: {
        Row: {
          added_at: string | null
          added_by: string | null
          domain: string
          reason: string
        }
        ComputedFields: never
        Insert: {
          added_at?: string | null
          added_by?: string | null
          domain: string
          reason: string
        }
        Update: {
          added_at?: string | null
          added_by?: string | null
          domain?: string
          reason?: string
        }
        Relationships: []
      }
      email_campaigns: {
        Row: {
          audience_filter: Json | null
          completed_at: string | null
          created_at: string
          from_email: string
          from_name: string
          id: string
          name: string
          reply_to: string | null
          slug: string
          started_at: string | null
          status: string
          template_id: string | null
          total_failed: number
          total_sent: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audience_filter?: Json | null
          completed_at?: string | null
          created_at?: string
          from_email?: string
          from_name?: string
          id?: string
          name: string
          reply_to?: string | null
          slug: string
          started_at?: string | null
          status?: string
          template_id?: string | null
          total_failed?: number
          total_sent?: number
          updated_at?: string
        }
        Update: {
          audience_filter?: Json | null
          completed_at?: string | null
          created_at?: string
          from_email?: string
          from_name?: string
          id?: string
          name?: string
          reply_to?: string | null
          slug?: string
          started_at?: string | null
          status?: string
          template_id?: string | null
          total_failed?: number
          total_sent?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_campaigns_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "email_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      email_contacts: {
        Row: {
          created_at: string
          email: string
          engagement_score: number | null
          first_name: string | null
          id: string
          last_clicked_at: string | null
          last_name: string | null
          last_opened_at: string | null
          last_sent_at: string | null
          metadata: Json | null
          phone: string | null
          source: string | null
          subscribed: boolean
          tags: string[] | null
          unsubscribe_token: string
          unsubscribed_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          engagement_score?: number | null
          first_name?: string | null
          id?: string
          last_clicked_at?: string | null
          last_name?: string | null
          last_opened_at?: string | null
          last_sent_at?: string | null
          metadata?: Json | null
          phone?: string | null
          source?: string | null
          subscribed?: boolean
          tags?: string[] | null
          unsubscribe_token?: string
          unsubscribed_at?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          engagement_score?: number | null
          first_name?: string | null
          id?: string
          last_clicked_at?: string | null
          last_name?: string | null
          last_opened_at?: string | null
          last_sent_at?: string | null
          metadata?: Json | null
          phone?: string | null
          source?: string | null
          subscribed?: boolean
          tags?: string[] | null
          unsubscribe_token?: string
          unsubscribed_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      email_sends: {
        Row: {
          batch_label: string | null
          campaign_id: string | null
          contact_id: string | null
          error_message: string | null
          id: string
          metadata: Json | null
          recipient_email: string
          resend_message_id: string | null
          sent_at: string
          status: string
          test_send: boolean
        }
        ComputedFields: never
        Insert: {
          batch_label?: string | null
          campaign_id?: string | null
          contact_id?: string | null
          error_message?: string | null
          id?: string
          metadata?: Json | null
          recipient_email: string
          resend_message_id?: string | null
          sent_at?: string
          status: string
          test_send?: boolean
        }
        Update: {
          batch_label?: string | null
          campaign_id?: string | null
          contact_id?: string | null
          error_message?: string | null
          id?: string
          metadata?: Json | null
          recipient_email?: string
          resend_message_id?: string | null
          sent_at?: string
          status?: string
          test_send?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "email_sends_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "email_campaign_stats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_sends_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "email_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_sends_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "email_contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      email_templates: {
        Row: {
          created_at: string
          html_body: string
          id: string
          metadata: Json | null
          name: string
          preheader: string | null
          slug: string
          subject: string
          text_body: string
          updated_at: string
          variables: string[] | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          html_body: string
          id?: string
          metadata?: Json | null
          name: string
          preheader?: string | null
          slug: string
          subject: string
          text_body: string
          updated_at?: string
          variables?: string[] | null
        }
        Update: {
          created_at?: string
          html_body?: string
          id?: string
          metadata?: Json | null
          name?: string
          preheader?: string | null
          slug?: string
          subject?: string
          text_body?: string
          updated_at?: string
          variables?: string[] | null
        }
        Relationships: []
      }
      fan_data: {
        Row: {
          created_at: string | null
          engagement_score: number | null
          fan_email: string | null
          fan_identifier: string | null
          fan_name: string | null
          fan_phone: string | null
          id: string
          last_interaction_at: string | null
          metadata: Json | null
          platform: string
          total_interactions: number | null
          total_streams: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          engagement_score?: number | null
          fan_email?: string | null
          fan_identifier?: string | null
          fan_name?: string | null
          fan_phone?: string | null
          id?: string
          last_interaction_at?: string | null
          metadata?: Json | null
          platform: string
          total_interactions?: number | null
          total_streams?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          engagement_score?: number | null
          fan_email?: string | null
          fan_identifier?: string | null
          fan_name?: string | null
          fan_phone?: string | null
          id?: string
          last_interaction_at?: string | null
          metadata?: Json | null
          platform?: string
          total_interactions?: number | null
          total_streams?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fan_data_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      fan_events: {
        Row: {
          campaign_id: string | null
          city: string | null
          country: string | null
          created_at: string | null
          device_type: string | null
          event_source: string | null
          event_type: string
          fan_profile_id: string | null
          id: string
          metadata: Json | null
          occurred_at: string
          song_slug: string | null
          user_id: string
          value: number | null
        }
        ComputedFields: never
        Insert: {
          campaign_id?: string | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          device_type?: string | null
          event_source?: string | null
          event_type: string
          fan_profile_id?: string | null
          id?: string
          metadata?: Json | null
          occurred_at?: string
          song_slug?: string | null
          user_id: string
          value?: number | null
        }
        Update: {
          campaign_id?: string | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          device_type?: string | null
          event_source?: string | null
          event_type?: string
          fan_profile_id?: string | null
          id?: string
          metadata?: Json | null
          occurred_at?: string
          song_slug?: string | null
          user_id?: string
          value?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "fan_events_fan_profile_id_fkey"
            columns: ["fan_profile_id"]
            isOneToOne: false
            referencedRelation: "fan_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fan_events_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      fan_profiles: {
        Row: {
          city: string | null
          country: string | null
          created_at: string | null
          email: string | null
          fan_score: number
          fan_tier: string
          first_song: string | null
          first_source: string | null
          first_touch_at: string | null
          id: string
          last_touch_at: string | null
          metadata: Json | null
          phone: string | null
          region: string | null
          total_cta_clicks: number
          total_email_signups: number
          total_page_views: number
          total_purchase_value: number
          total_purchases: number
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          country?: string | null
          created_at?: string | null
          email?: string | null
          fan_score?: number
          fan_tier?: string
          first_song?: string | null
          first_source?: string | null
          first_touch_at?: string | null
          id?: string
          last_touch_at?: string | null
          metadata?: Json | null
          phone?: string | null
          region?: string | null
          total_cta_clicks?: number
          total_email_signups?: number
          total_page_views?: number
          total_purchase_value?: number
          total_purchases?: number
          updated_at?: string | null
          user_id: string
        }
        Update: {
          city?: string | null
          country?: string | null
          created_at?: string | null
          email?: string | null
          fan_score?: number
          fan_tier?: string
          first_song?: string | null
          first_source?: string | null
          first_touch_at?: string | null
          id?: string
          last_touch_at?: string | null
          metadata?: Json | null
          phone?: string | null
          region?: string | null
          total_cta_clicks?: number
          total_email_signups?: number
          total_page_views?: number
          total_purchase_value?: number
          total_purchases?: number
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fan_profiles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      follower_snapshots: {
        Row: {
          created_at: string | null
          follower_count: number
          id: string
          playlist_id: string
          snapshot_date: string
          source: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          follower_count: number
          id?: string
          playlist_id: string
          snapshot_date?: string
          source?: string
        }
        Update: {
          created_at?: string | null
          follower_count?: number
          id?: string
          playlist_id?: string
          snapshot_date?: string
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "follower_snapshots_playlist_id_fkey"
            columns: ["playlist_id"]
            isOneToOne: false
            referencedRelation: "playlist_targets"
            referencedColumns: ["playlist_id"]
          },
        ]
      }
      growth_conversations: {
        Row: {
          created_at: string
          entity_id: string
          id: string
          last_interaction_at: string | null
          opportunity_id: string | null
          resolution_class: string | null
          status: string
          subject: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entity_id: string
          id?: string
          last_interaction_at?: string | null
          opportunity_id?: string | null
          resolution_class?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          entity_id?: string
          id?: string
          last_interaction_at?: string | null
          opportunity_id?: string | null
          resolution_class?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "growth_conversations_entity_id_fkey"
            columns: ["entity_id"]
            isOneToOne: false
            referencedRelation: "growth_entities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "growth_conversations_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "growth_opportunities"
            referencedColumns: ["id"]
          },
        ]
      }
      growth_entities: {
        Row: {
          canonical_url: string | null
          created_at: string
          created_by: string | null
          description: string | null
          entity_type: string
          id: string
          location: string | null
          metadata: NonNullable<Json>
          name: string
          parent_entity_id: string | null
          platform: string | null
          platform_external_id: string | null
          playlist_target_id: string | null
          radio_target_id: string | null
          relationship_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          canonical_url?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          entity_type: string
          id?: string
          location?: string | null
          metadata?: NonNullable<Json>
          name: string
          parent_entity_id?: string | null
          platform?: string | null
          platform_external_id?: string | null
          playlist_target_id?: string | null
          radio_target_id?: string | null
          relationship_id?: string | null
          updated_at?: string
        }
        Update: {
          canonical_url?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          entity_type?: string
          id?: string
          location?: string | null
          metadata?: NonNullable<Json>
          name?: string
          parent_entity_id?: string | null
          platform?: string | null
          platform_external_id?: string | null
          playlist_target_id?: string | null
          radio_target_id?: string | null
          relationship_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "growth_entities_parent_entity_id_fkey"
            columns: ["parent_entity_id"]
            isOneToOne: false
            referencedRelation: "growth_entities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "growth_entities_playlist_target_id_fkey"
            columns: ["playlist_target_id"]
            isOneToOne: false
            referencedRelation: "playlist_targets"
            referencedColumns: ["playlist_id"]
          },
          {
            foreignKeyName: "growth_entities_radio_target_id_fkey"
            columns: ["radio_target_id"]
            isOneToOne: false
            referencedRelation: "radio_targets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "growth_entities_relationship_id_fkey"
            columns: ["relationship_id"]
            isOneToOne: false
            referencedRelation: "relationships"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "growth_entities_relationship_id_fkey"
            columns: ["relationship_id"]
            isOneToOne: false
            referencedRelation: "v_relationship_summary"
            referencedColumns: ["id"]
          },
        ]
      }
      growth_interactions: {
        Row: {
          body_preview: string | null
          conversation_id: string | null
          created_at: string
          direction: string
          entity_id: string | null
          external_message_id: string | null
          external_thread_ref: string | null
          id: string
          in_reply_to: string | null
          interaction_type: string
          match_status: string
          occurred_at: string
          opportunity_id: string | null
          payload: NonNullable<Json>
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          body_preview?: string | null
          conversation_id?: string | null
          created_at?: string
          direction?: string
          entity_id?: string | null
          external_message_id?: string | null
          external_thread_ref?: string | null
          id?: string
          in_reply_to?: string | null
          interaction_type: string
          match_status?: string
          occurred_at?: string
          opportunity_id?: string | null
          payload?: NonNullable<Json>
          subject?: string | null
        }
        Update: {
          body_preview?: string | null
          conversation_id?: string | null
          created_at?: string
          direction?: string
          entity_id?: string | null
          external_message_id?: string | null
          external_thread_ref?: string | null
          id?: string
          in_reply_to?: string | null
          interaction_type?: string
          match_status?: string
          occurred_at?: string
          opportunity_id?: string | null
          payload?: NonNullable<Json>
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "growth_interactions_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "growth_conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "growth_interactions_entity_id_fkey"
            columns: ["entity_id"]
            isOneToOne: false
            referencedRelation: "growth_entities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "growth_interactions_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "growth_opportunities"
            referencedColumns: ["id"]
          },
        ]
      }
      growth_opportunities: {
        Row: {
          acted_at: string | null
          assigned_to: string | null
          audience_match_score: number | null
          conversion_probability: number | null
          created_at: string
          dedupe_key: string
          discovered_at: string
          discovery_evidence: NonNullable<Json>
          effort_score: number | null
          entity_id: string
          generated_message: string | null
          id: string
          lifetime_value_score: number | null
          manual_score: number | null
          match_status: string
          opportunity_score: number | null
          opportunity_type: string
          override_reason: string | null
          reach_score: number | null
          recommended_action: string | null
          recommended_end_seconds: number | null
          recommended_song_id: string | null
          recommended_start_seconds: number | null
          relationship_score: number | null
          response_probability: number | null
          risk_score: number | null
          score_confidence: number | null
          score_contributions: NonNullable<Json>
          score_overridden: boolean
          score_reason: string | null
          score_version: string | null
          scored_at: string | null
          snoozed_until: string | null
          source_platform: string | null
          source_url: string | null
          status: string
          title: string
          updated_at: string
          why_discovered: string | null
        }
        ComputedFields: never
        Insert: {
          acted_at?: string | null
          assigned_to?: string | null
          audience_match_score?: number | null
          conversion_probability?: number | null
          created_at?: string
          dedupe_key: string
          discovered_at?: string
          discovery_evidence?: NonNullable<Json>
          effort_score?: number | null
          entity_id: string
          generated_message?: string | null
          id?: string
          lifetime_value_score?: number | null
          manual_score?: number | null
          match_status?: string
          opportunity_score?: number | null
          opportunity_type: string
          override_reason?: string | null
          reach_score?: number | null
          recommended_action?: string | null
          recommended_end_seconds?: number | null
          recommended_song_id?: string | null
          recommended_start_seconds?: number | null
          relationship_score?: number | null
          response_probability?: number | null
          risk_score?: number | null
          score_confidence?: number | null
          score_contributions?: NonNullable<Json>
          score_overridden?: boolean
          score_reason?: string | null
          score_version?: string | null
          scored_at?: string | null
          snoozed_until?: string | null
          source_platform?: string | null
          source_url?: string | null
          status?: string
          title: string
          updated_at?: string
          why_discovered?: string | null
        }
        Update: {
          acted_at?: string | null
          assigned_to?: string | null
          audience_match_score?: number | null
          conversion_probability?: number | null
          created_at?: string
          dedupe_key?: string
          discovered_at?: string
          discovery_evidence?: NonNullable<Json>
          effort_score?: number | null
          entity_id?: string
          generated_message?: string | null
          id?: string
          lifetime_value_score?: number | null
          manual_score?: number | null
          match_status?: string
          opportunity_score?: number | null
          opportunity_type?: string
          override_reason?: string | null
          reach_score?: number | null
          recommended_action?: string | null
          recommended_end_seconds?: number | null
          recommended_song_id?: string | null
          recommended_start_seconds?: number | null
          relationship_score?: number | null
          response_probability?: number | null
          risk_score?: number | null
          score_confidence?: number | null
          score_contributions?: NonNullable<Json>
          score_overridden?: boolean
          score_reason?: string | null
          score_version?: string | null
          scored_at?: string | null
          snoozed_until?: string | null
          source_platform?: string | null
          source_url?: string | null
          status?: string
          title?: string
          updated_at?: string
          why_discovered?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "growth_opportunities_entity_id_fkey"
            columns: ["entity_id"]
            isOneToOne: false
            referencedRelation: "growth_entities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "growth_opportunities_recommended_song_id_fkey"
            columns: ["recommended_song_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      growth_org_intelligence: {
        Row: {
          activity_score: number | null
          aliases: string[]
          authority_score: number | null
          blacklist_status: string | null
          created_at: string
          deliverability_score: number | null
          genre_fit_score: number | null
          genres: string[]
          historical_response_score: number | null
          id: string
          known_contact_entity_ids: string[]
          known_submission_forms: NonNullable<Json>
          last_activity_at: string | null
          last_computed_at: string | null
          last_placement_at: string | null
          last_response_at: string | null
          notes: string | null
          org_quality_score: number | null
          organization_entity_id: string
          playlist_activity_score: number | null
          preferred_channels: string[]
          preferred_formats: string[]
          preferred_timing: NonNullable<Json>
          relationship_score: number | null
          response_history: NonNullable<Json>
          score_confidence: number | null
          score_contributions: NonNullable<Json>
          score_reason: string | null
          submission_friendliness_score: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activity_score?: number | null
          aliases?: string[]
          authority_score?: number | null
          blacklist_status?: string | null
          created_at?: string
          deliverability_score?: number | null
          genre_fit_score?: number | null
          genres?: string[]
          historical_response_score?: number | null
          id?: string
          known_contact_entity_ids?: string[]
          known_submission_forms?: NonNullable<Json>
          last_activity_at?: string | null
          last_computed_at?: string | null
          last_placement_at?: string | null
          last_response_at?: string | null
          notes?: string | null
          org_quality_score?: number | null
          organization_entity_id: string
          playlist_activity_score?: number | null
          preferred_channels?: string[]
          preferred_formats?: string[]
          preferred_timing?: NonNullable<Json>
          relationship_score?: number | null
          response_history?: NonNullable<Json>
          score_confidence?: number | null
          score_contributions?: NonNullable<Json>
          score_reason?: string | null
          submission_friendliness_score?: number | null
          updated_at?: string
        }
        Update: {
          activity_score?: number | null
          aliases?: string[]
          authority_score?: number | null
          blacklist_status?: string | null
          created_at?: string
          deliverability_score?: number | null
          genre_fit_score?: number | null
          genres?: string[]
          historical_response_score?: number | null
          id?: string
          known_contact_entity_ids?: string[]
          known_submission_forms?: NonNullable<Json>
          last_activity_at?: string | null
          last_computed_at?: string | null
          last_placement_at?: string | null
          last_response_at?: string | null
          notes?: string | null
          org_quality_score?: number | null
          organization_entity_id?: string
          playlist_activity_score?: number | null
          preferred_channels?: string[]
          preferred_formats?: string[]
          preferred_timing?: NonNullable<Json>
          relationship_score?: number | null
          response_history?: NonNullable<Json>
          score_confidence?: number | null
          score_contributions?: NonNullable<Json>
          score_reason?: string | null
          submission_friendliness_score?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "growth_org_intelligence_organization_entity_id_fkey"
            columns: ["organization_entity_id"]
            isOneToOne: true
            referencedRelation: "growth_entities"
            referencedColumns: ["id"]
          },
        ]
      }
      growth_relationship_events: {
        Row: {
          channel: string | null
          created_at: string
          direction: string
          entity_id: string | null
          event_type: string
          id: string
          occurred_at: string
          opportunity_id: string | null
          payload: NonNullable<Json>
          relationship_id: string | null
          source: string | null
          source_id: string | null
          weight: number
        }
        ComputedFields: never
        Insert: {
          channel?: string | null
          created_at?: string
          direction?: string
          entity_id?: string | null
          event_type: string
          id?: string
          occurred_at?: string
          opportunity_id?: string | null
          payload?: NonNullable<Json>
          relationship_id?: string | null
          source?: string | null
          source_id?: string | null
          weight?: number
        }
        Update: {
          channel?: string | null
          created_at?: string
          direction?: string
          entity_id?: string | null
          event_type?: string
          id?: string
          occurred_at?: string
          opportunity_id?: string | null
          payload?: NonNullable<Json>
          relationship_id?: string | null
          source?: string | null
          source_id?: string | null
          weight?: number
        }
        Relationships: [
          {
            foreignKeyName: "growth_relationship_events_entity_id_fkey"
            columns: ["entity_id"]
            isOneToOne: false
            referencedRelation: "growth_entities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "growth_relationship_events_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "growth_opportunities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "growth_relationship_events_relationship_id_fkey"
            columns: ["relationship_id"]
            isOneToOne: false
            referencedRelation: "relationships"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "growth_relationship_events_relationship_id_fkey"
            columns: ["relationship_id"]
            isOneToOne: false
            referencedRelation: "v_relationship_summary"
            referencedColumns: ["id"]
          },
        ]
      }
      licensing_pitch_log: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          approved_by_label: string | null
          audit_result: string | null
          company: string | null
          contact_email: string | null
          contact_name: string
          created_at: string
          dispatched_via: string | null
          draft_id: string | null
          email_body: string | null
          fee_status_at_send: string | null
          from_address: string | null
          id: string
          pitched_at: string
          placed: boolean
          reply_received: boolean
          resend_message_id: string | null
          response_notes: string | null
          response_status: string
          sent_at: string | null
          sent_by: string | null
          sent_by_label: string | null
          song_dna_version_id: string | null
          status: string
          subject: string | null
          supervisor_id: string | null
          terms_status_at_send: string | null
          track_id: string | null
          track_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          approved_by_label?: string | null
          audit_result?: string | null
          company?: string | null
          contact_email?: string | null
          contact_name: string
          created_at?: string
          dispatched_via?: string | null
          draft_id?: string | null
          email_body?: string | null
          fee_status_at_send?: string | null
          from_address?: string | null
          id?: string
          pitched_at?: string
          placed?: boolean
          reply_received?: boolean
          resend_message_id?: string | null
          response_notes?: string | null
          response_status?: string
          sent_at?: string | null
          sent_by?: string | null
          sent_by_label?: string | null
          song_dna_version_id?: string | null
          status?: string
          subject?: string | null
          supervisor_id?: string | null
          terms_status_at_send?: string | null
          track_id?: string | null
          track_name: string
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          approved_by_label?: string | null
          audit_result?: string | null
          company?: string | null
          contact_email?: string | null
          contact_name?: string
          created_at?: string
          dispatched_via?: string | null
          draft_id?: string | null
          email_body?: string | null
          fee_status_at_send?: string | null
          from_address?: string | null
          id?: string
          pitched_at?: string
          placed?: boolean
          reply_received?: boolean
          resend_message_id?: string | null
          response_notes?: string | null
          response_status?: string
          sent_at?: string | null
          sent_by?: string | null
          sent_by_label?: string | null
          song_dna_version_id?: string | null
          status?: string
          subject?: string | null
          supervisor_id?: string | null
          terms_status_at_send?: string | null
          track_id?: string | null
          track_name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "licensing_pitch_log_draft_id_fkey"
            columns: ["draft_id"]
            isOneToOne: false
            referencedRelation: "sync_research_pitch_drafts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "licensing_pitch_log_supervisor_id_fkey"
            columns: ["supervisor_id"]
            isOneToOne: false
            referencedRelation: "music_supervisors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "licensing_pitch_log_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      link_analytics: {
        Row: {
          city: string | null
          clicked_at: string | null
          conversion_value: number | null
          converted: boolean | null
          country: string | null
          device_type: string | null
          id: string
          ip_address: string | null
          link_id: string
          metadata: Json | null
          referrer: string | null
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          clicked_at?: string | null
          conversion_value?: number | null
          converted?: boolean | null
          country?: string | null
          device_type?: string | null
          id?: string
          ip_address?: string | null
          link_id: string
          metadata?: Json | null
          referrer?: string | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          city?: string | null
          clicked_at?: string | null
          conversion_value?: number | null
          converted?: boolean | null
          country?: string | null
          device_type?: string | null
          id?: string
          ip_address?: string | null
          link_id?: string
          metadata?: Json | null
          referrer?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "link_analytics_link_id_fkey"
            columns: ["link_id"]
            isOneToOne: false
            referencedRelation: "smart_links"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "link_analytics_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      lyrics_transcriptions: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          language: string
          notes: string | null
          plain_text: string
          provider_id: string | null
          provider_job_id: string | null
          source: string
          status: string
          storage_path: string | null
          timed_lines: NonNullable<Json>
          track_id: string
          updated_at: string
          updated_by: string | null
          version_number: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          language?: string
          notes?: string | null
          plain_text?: string
          provider_id?: string | null
          provider_job_id?: string | null
          source?: string
          status?: string
          storage_path?: string | null
          timed_lines?: NonNullable<Json>
          track_id: string
          updated_at?: string
          updated_by?: string | null
          version_number: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          language?: string
          notes?: string | null
          plain_text?: string
          provider_id?: string | null
          provider_job_id?: string | null
          source?: string
          status?: string
          storage_path?: string | null
          timed_lines?: NonNullable<Json>
          track_id?: string
          updated_at?: string
          updated_by?: string | null
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "lyrics_transcriptions_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_actions: {
        Row: {
          action_payload: Json | null
          action_type: string
          created_at: string | null
          executed_at: string | null
          id: string
          priority: string
          recommendation_text: string
          related_city: string | null
          related_fan_profile_id: string | null
          related_momentum_event_id: string | null
          related_song: string | null
          status: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_payload?: Json | null
          action_type: string
          created_at?: string | null
          executed_at?: string | null
          id?: string
          priority?: string
          recommendation_text: string
          related_city?: string | null
          related_fan_profile_id?: string | null
          related_momentum_event_id?: string | null
          related_song?: string | null
          status?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          action_payload?: Json | null
          action_type?: string
          created_at?: string | null
          executed_at?: string | null
          id?: string
          priority?: string
          recommendation_text?: string
          related_city?: string | null
          related_fan_profile_id?: string | null
          related_momentum_event_id?: string | null
          related_song?: string | null
          status?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "marketing_actions_related_fan_profile_id_fkey"
            columns: ["related_fan_profile_id"]
            isOneToOne: false
            referencedRelation: "fan_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "marketing_actions_related_momentum_event_id_fkey"
            columns: ["related_momentum_event_id"]
            isOneToOne: false
            referencedRelation: "momentum_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "marketing_actions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      momentum_events: {
        Row: {
          absolute_change: number | null
          current_value: number | null
          detected_at: string
          id: string
          metadata: Json | null
          metric_name: string
          metric_source: string
          percent_change: number | null
          previous_value: number | null
          related_city: string | null
          related_song: string | null
          severity: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          absolute_change?: number | null
          current_value?: number | null
          detected_at?: string
          id?: string
          metadata?: Json | null
          metric_name: string
          metric_source?: string
          percent_change?: number | null
          previous_value?: number | null
          related_city?: string | null
          related_song?: string | null
          severity?: string
          status?: string
          user_id: string
        }
        Update: {
          absolute_change?: number | null
          current_value?: number | null
          detected_at?: string
          id?: string
          metadata?: Json | null
          metric_name?: string
          metric_source?: string
          percent_change?: number | null
          previous_value?: number | null
          related_city?: string | null
          related_song?: string | null
          severity?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "momentum_events_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      music_supervisors: {
        Row: {
          company: string | null
          created_at: string
          email: string | null
          id: string
          name: string
          notes: string | null
          source: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name: string
          notes?: string | null
          source?: string | null
          updated_at?: string
        }
        Update: {
          company?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          source?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      non_curator_domains: {
        Row: {
          added_at: string | null
          category: string | null
          domain: string
          notes: string | null
        }
        ComputedFields: never
        Insert: {
          added_at?: string | null
          category?: string | null
          domain: string
          notes?: string | null
        }
        Update: {
          added_at?: string | null
          category?: string | null
          domain?: string
          notes?: string | null
        }
        Relationships: []
      }
      opportunity_actions: {
        Row: {
          action_type: string
          actor_kind: string
          actor_user_id: string | null
          channel: string | null
          created_at: string
          detail: NonNullable<Json>
          from_status: string | null
          id: string
          message_used: string | null
          opportunity_id: string | null
          to_status: string | null
        }
        ComputedFields: never
        Insert: {
          action_type: string
          actor_kind?: string
          actor_user_id?: string | null
          channel?: string | null
          created_at?: string
          detail?: NonNullable<Json>
          from_status?: string | null
          id?: string
          message_used?: string | null
          opportunity_id?: string | null
          to_status?: string | null
        }
        Update: {
          action_type?: string
          actor_kind?: string
          actor_user_id?: string | null
          channel?: string | null
          created_at?: string
          detail?: NonNullable<Json>
          from_status?: string | null
          id?: string
          message_used?: string | null
          opportunity_id?: string | null
          to_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "opportunity_actions_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "growth_opportunities"
            referencedColumns: ["id"]
          },
        ]
      }
      opportunity_outcomes: {
        Row: {
          conversion_value: number
          converted: boolean
          converted_at: string | null
          created_at: string
          detail: NonNullable<Json>
          id: string
          notes: string | null
          opportunity_id: string | null
          outcome_category: string | null
          outcome_type: string
          recorded_by: string | null
          resolution_class: string | null
          responded_at: string | null
          response_received: boolean
          succeeded: boolean | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          conversion_value?: number
          converted?: boolean
          converted_at?: string | null
          created_at?: string
          detail?: NonNullable<Json>
          id?: string
          notes?: string | null
          opportunity_id?: string | null
          outcome_category?: string | null
          outcome_type: string
          recorded_by?: string | null
          resolution_class?: string | null
          responded_at?: string | null
          response_received?: boolean
          succeeded?: boolean | null
          updated_at?: string
        }
        Update: {
          conversion_value?: number
          converted?: boolean
          converted_at?: string | null
          created_at?: string
          detail?: NonNullable<Json>
          id?: string
          notes?: string | null
          opportunity_id?: string | null
          outcome_category?: string | null
          outcome_type?: string
          recorded_by?: string | null
          resolution_class?: string | null
          responded_at?: string | null
          response_received?: boolean
          succeeded?: boolean | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "opportunity_outcomes_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "growth_opportunities"
            referencedColumns: ["id"]
          },
        ]
      }
      ops_incidents: {
        Row: {
          acknowledged_by: string | null
          campaign_id: string | null
          category: string
          created_at: string
          created_by: string | null
          detail: NonNullable<Json>
          id: string
          related_entity: string | null
          related_id: string | null
          resolved_by: string | null
          severity: string
          status: string
          title: string
          track_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          acknowledged_by?: string | null
          campaign_id?: string | null
          category?: string
          created_at?: string
          created_by?: string | null
          detail?: NonNullable<Json>
          id?: string
          related_entity?: string | null
          related_id?: string | null
          resolved_by?: string | null
          severity?: string
          status?: string
          title: string
          track_id?: string | null
          updated_at?: string
        }
        Update: {
          acknowledged_by?: string | null
          campaign_id?: string | null
          category?: string
          created_at?: string
          created_by?: string | null
          detail?: NonNullable<Json>
          id?: string
          related_entity?: string | null
          related_id?: string | null
          resolved_by?: string | null
          severity?: string
          status?: string
          title?: string
          track_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ops_incidents_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      ops_settings: {
        Row: {
          created_at: string
          description: string | null
          setting_key: string
          setting_value: NonNullable<Json>
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          setting_key: string
          setting_value?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          setting_key?: string
          setting_value?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      outreach_decision_shadow_log: {
        Row: {
          campaign_id: string | null
          created_at: string
          decision_code: string
          detail: NonNullable<Json>
          id: string
          mode: string
          playlist_id: string | null
          route: string
          song_dna_version_id: string | null
          track_id: string | null
          would_allow: boolean
        }
        ComputedFields: never
        Insert: {
          campaign_id?: string | null
          created_at?: string
          decision_code: string
          detail?: NonNullable<Json>
          id?: string
          mode: string
          playlist_id?: string | null
          route: string
          song_dna_version_id?: string | null
          track_id?: string | null
          would_allow: boolean
        }
        Update: {
          campaign_id?: string | null
          created_at?: string
          decision_code?: string
          detail?: NonNullable<Json>
          id?: string
          mode?: string
          playlist_id?: string | null
          route?: string
          song_dna_version_id?: string | null
          track_id?: string | null
          would_allow?: boolean
        }
        Relationships: []
      }
      outreach_drafts: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          approved_content_hash: string | null
          body: string
          campaign_id: string | null
          channel: string
          created_at: string
          env: string
          generated_at: string
          generated_by: string
          id: string
          is_test: boolean
          metadata: Json | null
          ops_idempotency_key: string | null
          pitch_copy_hash: string | null
          pitch_copy_source: string | null
          pitch_log_id: string | null
          platform: string | null
          playlist_id: string
          recipient: string | null
          sent_at: string | null
          song_dna_version_id: string | null
          status: string
          streaming_link: string | null
          subject: string | null
          template_id: string | null
          track_id: string | null
          track_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          approved_content_hash?: string | null
          body: string
          campaign_id?: string | null
          channel: string
          created_at?: string
          env?: string
          generated_at?: string
          generated_by?: string
          id?: string
          is_test?: boolean
          metadata?: Json | null
          ops_idempotency_key?: string | null
          pitch_copy_hash?: string | null
          pitch_copy_source?: string | null
          pitch_log_id?: string | null
          platform?: string | null
          playlist_id: string
          recipient?: string | null
          sent_at?: string | null
          song_dna_version_id?: string | null
          status?: string
          streaming_link?: string | null
          subject?: string | null
          template_id?: string | null
          track_id?: string | null
          track_name: string
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          approved_content_hash?: string | null
          body?: string
          campaign_id?: string | null
          channel?: string
          created_at?: string
          env?: string
          generated_at?: string
          generated_by?: string
          id?: string
          is_test?: boolean
          metadata?: Json | null
          ops_idempotency_key?: string | null
          pitch_copy_hash?: string | null
          pitch_copy_source?: string | null
          pitch_log_id?: string | null
          platform?: string | null
          playlist_id?: string
          recipient?: string | null
          sent_at?: string | null
          song_dna_version_id?: string | null
          status?: string
          streaming_link?: string | null
          subject?: string | null
          template_id?: string | null
          track_id?: string | null
          track_name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "outreach_drafts_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "pitch_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "outreach_drafts_pitch_log_id_fkey"
            columns: ["pitch_log_id"]
            isOneToOne: false
            referencedRelation: "pitch_log"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "outreach_drafts_playlist_id_fkey"
            columns: ["playlist_id"]
            isOneToOne: false
            referencedRelation: "playlist_targets"
            referencedColumns: ["playlist_id"]
          },
          {
            foreignKeyName: "outreach_drafts_song_dna_version_id_fkey"
            columns: ["song_dna_version_id"]
            isOneToOne: false
            referencedRelation: "song_dna_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "outreach_drafts_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "pitch_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "outreach_drafts_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      outreach_mismatch_overrides: {
        Row: {
          actor_user_id: string
          campaign_id: string
          created_at: string
          id: string
          playlist_id: string
          reason: string
          song_dna_version_id: string
          track_id: string
        }
        ComputedFields: never
        Insert: {
          actor_user_id: string
          campaign_id: string
          created_at?: string
          id?: string
          playlist_id: string
          reason: string
          song_dna_version_id: string
          track_id: string
        }
        Update: {
          actor_user_id?: string
          campaign_id?: string
          created_at?: string
          id?: string
          playlist_id?: string
          reason?: string
          song_dna_version_id?: string
          track_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "outreach_mismatch_overrides_song_dna_version_id_fkey"
            columns: ["song_dna_version_id"]
            isOneToOne: false
            referencedRelation: "song_dna_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "outreach_mismatch_overrides_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      pitch_campaigns: {
        Row: {
          activated_at: string | null
          approved_by: string | null
          configuration_snapshot: NonNullable<Json>
          created_at: string
          created_by: string | null
          daily_target: number
          ended_at: string | null
          id: string
          notes: string | null
          paused_at: string | null
          pitch_copy: string | null
          pitch_subject_template: string | null
          smart_link_id: string | null
          song_dna_version_id: string | null
          started_at: string | null
          status: string
          taxonomy_version: string | null
          track_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activated_at?: string | null
          approved_by?: string | null
          configuration_snapshot?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          daily_target?: number
          ended_at?: string | null
          id?: string
          notes?: string | null
          paused_at?: string | null
          pitch_copy?: string | null
          pitch_subject_template?: string | null
          smart_link_id?: string | null
          song_dna_version_id?: string | null
          started_at?: string | null
          status?: string
          taxonomy_version?: string | null
          track_id: string
          updated_at?: string
        }
        Update: {
          activated_at?: string | null
          approved_by?: string | null
          configuration_snapshot?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          daily_target?: number
          ended_at?: string | null
          id?: string
          notes?: string | null
          paused_at?: string | null
          pitch_copy?: string | null
          pitch_subject_template?: string | null
          smart_link_id?: string | null
          song_dna_version_id?: string | null
          started_at?: string | null
          status?: string
          taxonomy_version?: string | null
          track_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pitch_campaigns_smart_link_id_fkey"
            columns: ["smart_link_id"]
            isOneToOne: false
            referencedRelation: "smart_links"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pitch_campaigns_song_dna_version_id_fkey"
            columns: ["song_dna_version_id"]
            isOneToOne: false
            referencedRelation: "song_dna_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pitch_campaigns_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      pitch_log: {
        Row: {
          approval_required: boolean | null
          approved_at: string | null
          approved_by: string | null
          audit_result: string | null
          campaign_id: string | null
          cooldown_until: string | null
          created_at: string | null
          curator_email: string
          dispatched_via: string | null
          draft_id: string | null
          email_body: string | null
          follow_up_at: string | null
          id: string
          method: string | null
          pitch_copy_hash: string | null
          pitch_copy_source: string | null
          pitched_at: string | null
          placed: boolean | null
          placement_status: string | null
          platform_cost_usd: number | null
          platform_name: string | null
          platform_pitch_id: string | null
          platform_pitch_url: string | null
          playlist_id: string | null
          reply_received: boolean | null
          resend_message_id: string | null
          response_notes: string | null
          sent_at: string | null
          sent_by: string | null
          song_dna_version_id: string | null
          status: string
          subject: string | null
          terms_status_at_send: string | null
          track_id: string | null
          track_name: string
        }
        ComputedFields: never
        Insert: {
          approval_required?: boolean | null
          approved_at?: string | null
          approved_by?: string | null
          audit_result?: string | null
          campaign_id?: string | null
          cooldown_until?: string | null
          created_at?: string | null
          curator_email: string
          dispatched_via?: string | null
          draft_id?: string | null
          email_body?: string | null
          follow_up_at?: string | null
          id?: string
          method?: string | null
          pitch_copy_hash?: string | null
          pitch_copy_source?: string | null
          pitched_at?: string | null
          placed?: boolean | null
          placement_status?: string | null
          platform_cost_usd?: number | null
          platform_name?: string | null
          platform_pitch_id?: string | null
          platform_pitch_url?: string | null
          playlist_id?: string | null
          reply_received?: boolean | null
          resend_message_id?: string | null
          response_notes?: string | null
          sent_at?: string | null
          sent_by?: string | null
          song_dna_version_id?: string | null
          status?: string
          subject?: string | null
          terms_status_at_send?: string | null
          track_id?: string | null
          track_name: string
        }
        Update: {
          approval_required?: boolean | null
          approved_at?: string | null
          approved_by?: string | null
          audit_result?: string | null
          campaign_id?: string | null
          cooldown_until?: string | null
          created_at?: string | null
          curator_email?: string
          dispatched_via?: string | null
          draft_id?: string | null
          email_body?: string | null
          follow_up_at?: string | null
          id?: string
          method?: string | null
          pitch_copy_hash?: string | null
          pitch_copy_source?: string | null
          pitched_at?: string | null
          placed?: boolean | null
          placement_status?: string | null
          platform_cost_usd?: number | null
          platform_name?: string | null
          platform_pitch_id?: string | null
          platform_pitch_url?: string | null
          playlist_id?: string | null
          reply_received?: boolean | null
          resend_message_id?: string | null
          response_notes?: string | null
          sent_at?: string | null
          sent_by?: string | null
          song_dna_version_id?: string | null
          status?: string
          subject?: string | null
          terms_status_at_send?: string | null
          track_id?: string | null
          track_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "pitch_log_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "pitch_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pitch_log_draft_id_fkey"
            columns: ["draft_id"]
            isOneToOne: false
            referencedRelation: "outreach_drafts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pitch_log_playlist_id_fkey"
            columns: ["playlist_id"]
            isOneToOne: false
            referencedRelation: "playlist_targets"
            referencedColumns: ["playlist_id"]
          },
          {
            foreignKeyName: "pitch_log_song_dna_version_id_fkey"
            columns: ["song_dna_version_id"]
            isOneToOne: false
            referencedRelation: "song_dna_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pitch_log_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      pitch_templates: {
        Row: {
          body_template: string
          channel: string
          id: string
          is_active: boolean
          is_warm: boolean
          subject_template: string
          tone: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body_template: string
          channel?: string
          id?: string
          is_active?: boolean
          is_warm?: boolean
          subject_template: string
          tone: string
          updated_at?: string
        }
        Update: {
          body_template?: string
          channel?: string
          id?: string
          is_active?: boolean
          is_warm?: boolean
          subject_template?: string
          tone?: string
          updated_at?: string
        }
        Relationships: []
      }
      platform_connections: {
        Row: {
          access_token: string | null
          created_at: string | null
          id: string
          is_connected: boolean | null
          last_synced_at: string | null
          metadata: Json | null
          pixel_id: string | null
          platform: string
          platform_user_id: string | null
          profile_url: string | null
          refresh_token: string | null
          token_expires_at: string | null
          updated_at: string | null
          user_id: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          access_token?: string | null
          created_at?: string | null
          id?: string
          is_connected?: boolean | null
          last_synced_at?: string | null
          metadata?: Json | null
          pixel_id?: string | null
          platform: string
          platform_user_id?: string | null
          profile_url?: string | null
          refresh_token?: string | null
          token_expires_at?: string | null
          updated_at?: string | null
          user_id: string
          username?: string | null
        }
        Update: {
          access_token?: string | null
          created_at?: string | null
          id?: string
          is_connected?: boolean | null
          last_synced_at?: string | null
          metadata?: Json | null
          pixel_id?: string | null
          platform?: string
          platform_user_id?: string | null
          profile_url?: string | null
          refresh_token?: string | null
          token_expires_at?: string | null
          updated_at?: string | null
          user_id?: string
          username?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "platform_connections_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      playlist_categories: {
        Row: {
          category_id: string
          playlist_id: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          playlist_id: string
        }
        Update: {
          category_id?: string
          playlist_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "playlist_categories_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "playlist_categories_playlist_id_fkey"
            columns: ["playlist_id"]
            isOneToOne: false
            referencedRelation: "playlist_targets"
            referencedColumns: ["playlist_id"]
          },
        ]
      }
      playlist_ops_ledger: {
        Row: {
          approval_result: string | null
          approved_at: string | null
          approved_by: string | null
          approved_by_label: string | null
          approved_song_dna_version_id: string | null
          campaign_id: string | null
          created_at: string
          discovered_at: string | null
          discovered_by: string | null
          discovered_by_label: string | null
          discovery_date: string | null
          discovery_source: string | null
          draft_id: string | null
          drafted_at: string | null
          drafted_by: string | null
          drafted_by_label: string | null
          email_message_id: string | null
          email_thread_id: string | null
          id: string
          incident_id: string | null
          last_inbox_check_at: string | null
          last_placement_check_at: string | null
          next_placement_check_at: string | null
          next_response_check_at: string | null
          placement_checked_by: string | null
          placement_checked_by_label: string | null
          placement_evidence: Json | null
          placement_status: string | null
          playlist_target_id: string | null
          rejection_or_shortfall_reason: string | null
          response_checked_by: string | null
          response_checked_by_label: string | null
          response_draft: string | null
          response_sent_at: string | null
          response_status: string | null
          send_result: string | null
          sent_at: string | null
          sent_by: string | null
          sent_by_label: string | null
          track_id: string
          updated_at: string
          verification_result: string | null
          verified_at: string | null
          verified_by: string | null
          verified_by_label: string | null
        }
        ComputedFields: never
        Insert: {
          approval_result?: string | null
          approved_at?: string | null
          approved_by?: string | null
          approved_by_label?: string | null
          approved_song_dna_version_id?: string | null
          campaign_id?: string | null
          created_at?: string
          discovered_at?: string | null
          discovered_by?: string | null
          discovered_by_label?: string | null
          discovery_date?: string | null
          discovery_source?: string | null
          draft_id?: string | null
          drafted_at?: string | null
          drafted_by?: string | null
          drafted_by_label?: string | null
          email_message_id?: string | null
          email_thread_id?: string | null
          id?: string
          incident_id?: string | null
          last_inbox_check_at?: string | null
          last_placement_check_at?: string | null
          next_placement_check_at?: string | null
          next_response_check_at?: string | null
          placement_checked_by?: string | null
          placement_checked_by_label?: string | null
          placement_evidence?: Json | null
          placement_status?: string | null
          playlist_target_id?: string | null
          rejection_or_shortfall_reason?: string | null
          response_checked_by?: string | null
          response_checked_by_label?: string | null
          response_draft?: string | null
          response_sent_at?: string | null
          response_status?: string | null
          send_result?: string | null
          sent_at?: string | null
          sent_by?: string | null
          sent_by_label?: string | null
          track_id: string
          updated_at?: string
          verification_result?: string | null
          verified_at?: string | null
          verified_by?: string | null
          verified_by_label?: string | null
        }
        Update: {
          approval_result?: string | null
          approved_at?: string | null
          approved_by?: string | null
          approved_by_label?: string | null
          approved_song_dna_version_id?: string | null
          campaign_id?: string | null
          created_at?: string
          discovered_at?: string | null
          discovered_by?: string | null
          discovered_by_label?: string | null
          discovery_date?: string | null
          discovery_source?: string | null
          draft_id?: string | null
          drafted_at?: string | null
          drafted_by?: string | null
          drafted_by_label?: string | null
          email_message_id?: string | null
          email_thread_id?: string | null
          id?: string
          incident_id?: string | null
          last_inbox_check_at?: string | null
          last_placement_check_at?: string | null
          next_placement_check_at?: string | null
          next_response_check_at?: string | null
          placement_checked_by?: string | null
          placement_checked_by_label?: string | null
          placement_evidence?: Json | null
          placement_status?: string | null
          playlist_target_id?: string | null
          rejection_or_shortfall_reason?: string | null
          response_checked_by?: string | null
          response_checked_by_label?: string | null
          response_draft?: string | null
          response_sent_at?: string | null
          response_status?: string | null
          send_result?: string | null
          sent_at?: string | null
          sent_by?: string | null
          sent_by_label?: string | null
          track_id?: string
          updated_at?: string
          verification_result?: string | null
          verified_at?: string | null
          verified_by?: string | null
          verified_by_label?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "playlist_ops_ledger_song_dna_fkey"
            columns: ["approved_song_dna_version_id"]
            isOneToOne: false
            referencedRelation: "song_dna_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "playlist_ops_ledger_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      playlist_targets: {
        Row: {
          authenticity_notes: string | null
          authenticity_score: number | null
          bounce_count: number | null
          contact_confidence: number | null
          contact_method: string
          created_at: string | null
          curator_email: string | null
          curator_handle: string | null
          curator_instagram: string | null
          curator_linktree: string | null
          curator_name: string | null
          curator_submission_dm: string | null
          curator_submission_note: string | null
          curator_submission_url: string | null
          curator_tiktok: string | null
          curator_twitter: string | null
          curator_url: string | null
          curator_website: string | null
          discovered_by: string | null
          discovered_by_label: string | null
          discovery_profile_id: string | null
          follower_count: number | null
          form_cost: string | null
          form_deadline: string | null
          form_login_required: boolean | null
          form_manual_submit_result: string | null
          form_manual_submitted_at: string | null
          form_manual_submitted_by: string | null
          form_required_fields: string[] | null
          form_requirements: string | null
          form_source_evidence: string | null
          form_url: string | null
          form_verified_at: string | null
          fraud_score: number | null
          fraud_verdict: string | null
          id: string
          ig_curator_account: string | null
          ig_dm_draft: string | null
          ig_manual_response_status: string | null
          ig_manual_submitted_at: string | null
          ig_manual_submitted_by: string | null
          ig_source_evidence: string | null
          ig_verified_at: string | null
          is_active: boolean | null
          is_paid: boolean | null
          lane: string | null
          last_bounced_at: string | null
          last_enriched_at: string | null
          last_pitched_at: string | null
          last_verified_at: string | null
          legitimacy_score: number | null
          notes: string | null
          operator_group_id: string | null
          overlap_score: number | null
          path_verification_notes: string | null
          path_verified: boolean
          pitch_count: number
          pitch_status: string | null
          pitched_at: string | null
          platform: string
          playlist_id: string
          playlist_name: string
          recommended_pitch_angle: string | null
          research_context: Json | null
          similar_artists: Json | null
          song_dna_version_id: string | null
          spotify_owner_id: string | null
          submission_cost: string
          submission_method: string | null
          submission_url: string | null
          tier: number | null
          track_count: number | null
          track_name: string
          updated_at: string | null
          verification_notes: string | null
          verification_status: string
          verified_by: string | null
          verified_by_label: string | null
          vibe_tags: Json | null
          whitelist_status: boolean | null
          why_it_fits: string | null
        }
        ComputedFields: never
        Insert: {
          authenticity_notes?: string | null
          authenticity_score?: number | null
          bounce_count?: number | null
          contact_confidence?: number | null
          contact_method?: string
          created_at?: string | null
          curator_email?: string | null
          curator_handle?: string | null
          curator_instagram?: string | null
          curator_linktree?: string | null
          curator_name?: string | null
          curator_submission_dm?: string | null
          curator_submission_note?: string | null
          curator_submission_url?: string | null
          curator_tiktok?: string | null
          curator_twitter?: string | null
          curator_url?: string | null
          curator_website?: string | null
          discovered_by?: string | null
          discovered_by_label?: string | null
          discovery_profile_id?: string | null
          follower_count?: number | null
          form_cost?: string | null
          form_deadline?: string | null
          form_login_required?: boolean | null
          form_manual_submit_result?: string | null
          form_manual_submitted_at?: string | null
          form_manual_submitted_by?: string | null
          form_required_fields?: string[] | null
          form_requirements?: string | null
          form_source_evidence?: string | null
          form_url?: string | null
          form_verified_at?: string | null
          fraud_score?: number | null
          fraud_verdict?: string | null
          id?: string
          ig_curator_account?: string | null
          ig_dm_draft?: string | null
          ig_manual_response_status?: string | null
          ig_manual_submitted_at?: string | null
          ig_manual_submitted_by?: string | null
          ig_source_evidence?: string | null
          ig_verified_at?: string | null
          is_active?: boolean | null
          is_paid?: never
          lane?: string | null
          last_bounced_at?: string | null
          last_enriched_at?: string | null
          last_pitched_at?: string | null
          last_verified_at?: string | null
          legitimacy_score?: number | null
          notes?: string | null
          operator_group_id?: string | null
          overlap_score?: number | null
          path_verification_notes?: string | null
          path_verified?: boolean
          pitch_count?: number
          pitch_status?: string | null
          pitched_at?: string | null
          platform?: string
          playlist_id: string
          playlist_name: string
          recommended_pitch_angle?: string | null
          research_context?: Json | null
          similar_artists?: Json | null
          song_dna_version_id?: string | null
          spotify_owner_id?: string | null
          submission_cost?: string
          submission_method?: string | null
          submission_url?: string | null
          tier?: number | null
          track_count?: number | null
          track_name?: string
          updated_at?: string | null
          verification_notes?: string | null
          verification_status?: string
          verified_by?: string | null
          verified_by_label?: string | null
          vibe_tags?: Json | null
          whitelist_status?: boolean | null
          why_it_fits?: string | null
        }
        Update: {
          authenticity_notes?: string | null
          authenticity_score?: number | null
          bounce_count?: number | null
          contact_confidence?: number | null
          contact_method?: string
          created_at?: string | null
          curator_email?: string | null
          curator_handle?: string | null
          curator_instagram?: string | null
          curator_linktree?: string | null
          curator_name?: string | null
          curator_submission_dm?: string | null
          curator_submission_note?: string | null
          curator_submission_url?: string | null
          curator_tiktok?: string | null
          curator_twitter?: string | null
          curator_url?: string | null
          curator_website?: string | null
          discovered_by?: string | null
          discovered_by_label?: string | null
          discovery_profile_id?: string | null
          follower_count?: number | null
          form_cost?: string | null
          form_deadline?: string | null
          form_login_required?: boolean | null
          form_manual_submit_result?: string | null
          form_manual_submitted_at?: string | null
          form_manual_submitted_by?: string | null
          form_required_fields?: string[] | null
          form_requirements?: string | null
          form_source_evidence?: string | null
          form_url?: string | null
          form_verified_at?: string | null
          fraud_score?: number | null
          fraud_verdict?: string | null
          id?: string
          ig_curator_account?: string | null
          ig_dm_draft?: string | null
          ig_manual_response_status?: string | null
          ig_manual_submitted_at?: string | null
          ig_manual_submitted_by?: string | null
          ig_source_evidence?: string | null
          ig_verified_at?: string | null
          is_active?: boolean | null
          is_paid?: never
          lane?: string | null
          last_bounced_at?: string | null
          last_enriched_at?: string | null
          last_pitched_at?: string | null
          last_verified_at?: string | null
          legitimacy_score?: number | null
          notes?: string | null
          operator_group_id?: string | null
          overlap_score?: number | null
          path_verification_notes?: string | null
          path_verified?: boolean
          pitch_count?: number
          pitch_status?: string | null
          pitched_at?: string | null
          platform?: string
          playlist_id?: string
          playlist_name?: string
          recommended_pitch_angle?: string | null
          research_context?: Json | null
          similar_artists?: Json | null
          song_dna_version_id?: string | null
          spotify_owner_id?: string | null
          submission_cost?: string
          submission_method?: string | null
          submission_url?: string | null
          tier?: number | null
          track_count?: number | null
          track_name?: string
          updated_at?: string | null
          verification_notes?: string | null
          verification_status?: string
          verified_by?: string | null
          verified_by_label?: string | null
          vibe_tags?: Json | null
          whitelist_status?: boolean | null
          why_it_fits?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "playlist_targets_discovery_profile_fkey"
            columns: ["discovery_profile_id"]
            isOneToOne: false
            referencedRelation: "discovery_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "playlist_targets_song_dna_fkey"
            columns: ["song_dna_version_id"]
            isOneToOne: false
            referencedRelation: "song_dna_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      press_kits: {
        Row: {
          assets: NonNullable<Json>
          bio_long: string | null
          bio_short: string | null
          created_at: string
          created_by: string | null
          id: string
          links: NonNullable<Json>
          notes: string | null
          one_liner: string | null
          press_email: string | null
          published_at: string | null
          slug: string
          status: string
          title: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          assets?: NonNullable<Json>
          bio_long?: string | null
          bio_short?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          links?: NonNullable<Json>
          notes?: string | null
          one_liner?: string | null
          press_email?: string | null
          published_at?: string | null
          slug: string
          status?: string
          title: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          assets?: NonNullable<Json>
          bio_long?: string | null
          bio_short?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          links?: NonNullable<Json>
          notes?: string | null
          one_liner?: string | null
          press_email?: string | null
          published_at?: string | null
          slug?: string
          status?: string
          title?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      private_license_evidence: {
        Row: {
          created_at: string
          id: string
          label: string
          notes: string | null
          storage_path: string | null
          track_id: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          label: string
          notes?: string | null
          storage_path?: string | null
          track_id: string
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          label?: string
          notes?: string | null
          storage_path?: string | null
          track_id?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "private_license_evidence_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          artist_name: string | null
          avatar_url: string | null
          created_at: string | null
          email: string | null
          full_name: string | null
          id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          artist_name?: string | null
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          updated_at?: string | null
        }
        Update: {
          artist_name?: string | null
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      radio_pitch_log: {
        Row: {
          body: string | null
          channel: string
          created_at: string | null
          id: string
          recipient: string | null
          reply_received: boolean | null
          resend_message_id: string | null
          sent_at: string | null
          song_id: string | null
          song_name: string | null
          station_call_sign: string | null
          station_id: string | null
          status: string
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          channel?: string
          created_at?: string | null
          id?: string
          recipient?: string | null
          reply_received?: boolean | null
          resend_message_id?: string | null
          sent_at?: string | null
          song_id?: string | null
          song_name?: string | null
          station_call_sign?: string | null
          station_id?: string | null
          status?: string
          subject?: string | null
        }
        Update: {
          body?: string | null
          channel?: string
          created_at?: string | null
          id?: string
          recipient?: string | null
          reply_received?: boolean | null
          resend_message_id?: string | null
          sent_at?: string | null
          song_id?: string | null
          song_name?: string | null
          station_call_sign?: string | null
          station_id?: string | null
          status?: string
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "radio_pitch_log_station_id_fkey"
            columns: ["station_id"]
            isOneToOne: false
            referencedRelation: "radio_targets"
            referencedColumns: ["station_id"]
          },
        ]
      }
      radio_targets: {
        Row: {
          area_name: string | null
          city: string | null
          contact_email: string | null
          contact_name: string | null
          contact_url: string | null
          country_code: string | null
          created_at: string | null
          id: string
          last_contact_at: string | null
          metadata: Json | null
          notes: string | null
          pitch_status: string
          pitched_at: string | null
          songs_played: Json | null
          station_call_sign: string
          station_id: string
          station_type: string
          submission_method: string | null
          timezone: string | null
          total_spins: number | null
          updated_at: string | null
          warmth: string
        }
        ComputedFields: never
        Insert: {
          area_name?: string | null
          city?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_url?: string | null
          country_code?: string | null
          created_at?: string | null
          id?: string
          last_contact_at?: string | null
          metadata?: Json | null
          notes?: string | null
          pitch_status?: string
          pitched_at?: string | null
          songs_played?: Json | null
          station_call_sign: string
          station_id: string
          station_type?: string
          submission_method?: string | null
          timezone?: string | null
          total_spins?: number | null
          updated_at?: string | null
          warmth?: string
        }
        Update: {
          area_name?: string | null
          city?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_url?: string | null
          country_code?: string | null
          created_at?: string | null
          id?: string
          last_contact_at?: string | null
          metadata?: Json | null
          notes?: string | null
          pitch_status?: string
          pitched_at?: string | null
          songs_played?: Json | null
          station_call_sign?: string
          station_id?: string
          station_type?: string
          submission_method?: string | null
          timezone?: string | null
          total_spins?: number | null
          updated_at?: string | null
          warmth?: string
        }
        Relationships: []
      }
      relationship_history: {
        Row: {
          campaign_id: string | null
          catalog_placements: number | null
          created_at: string
          dj: string | null
          event_type: Database["public"]["Enums"]["relationship_event_type"]
          frequency: string | null
          id: string
          lifetime_value: number | null
          num_additions: number | null
          num_removals: number | null
          occurred_at: string
          payload: Json | null
          playlist_id: string | null
          playlist_name: string | null
          relationship_id: string
          show: string | null
          song: string | null
          songs_added: Json | null
          source: string
          source_id: string | null
          spins: number | null
          station_id: string | null
          territory: string | null
        }
        ComputedFields: never
        Insert: {
          campaign_id?: string | null
          catalog_placements?: number | null
          created_at?: string
          dj?: string | null
          event_type: Database["public"]["Enums"]["relationship_event_type"]
          frequency?: string | null
          id?: string
          lifetime_value?: number | null
          num_additions?: number | null
          num_removals?: number | null
          occurred_at?: string
          payload?: Json | null
          playlist_id?: string | null
          playlist_name?: string | null
          relationship_id: string
          show?: string | null
          song?: string | null
          songs_added?: Json | null
          source: string
          source_id?: string | null
          spins?: number | null
          station_id?: string | null
          territory?: string | null
        }
        Update: {
          campaign_id?: string | null
          catalog_placements?: number | null
          created_at?: string
          dj?: string | null
          event_type?: Database["public"]["Enums"]["relationship_event_type"]
          frequency?: string | null
          id?: string
          lifetime_value?: number | null
          num_additions?: number | null
          num_removals?: number | null
          occurred_at?: string
          payload?: Json | null
          playlist_id?: string | null
          playlist_name?: string | null
          relationship_id?: string
          show?: string | null
          song?: string | null
          songs_added?: Json | null
          source?: string
          source_id?: string | null
          spins?: number | null
          station_id?: string | null
          territory?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "relationship_history_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "pitch_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "relationship_history_relationship_id_fkey"
            columns: ["relationship_id"]
            isOneToOne: false
            referencedRelation: "relationships"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "relationship_history_relationship_id_fkey"
            columns: ["relationship_id"]
            isOneToOne: false
            referencedRelation: "v_relationship_summary"
            referencedColumns: ["id"]
          },
        ]
      }
      relationship_playlists: {
        Row: {
          created_at: string
          first_discovered: string | null
          follower_count: number | null
          genre: string | null
          id: string
          is_active: boolean
          last_seen: string | null
          playlist_id: string
          playlist_name: string | null
          relationship_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          first_discovered?: string | null
          follower_count?: number | null
          genre?: string | null
          id?: string
          is_active?: boolean
          last_seen?: string | null
          playlist_id: string
          playlist_name?: string | null
          relationship_id: string
        }
        Update: {
          created_at?: string
          first_discovered?: string | null
          follower_count?: number | null
          genre?: string | null
          id?: string
          is_active?: boolean
          last_seen?: string | null
          playlist_id?: string
          playlist_name?: string | null
          relationship_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "relationship_playlists_playlist_id_fkey"
            columns: ["playlist_id"]
            isOneToOne: true
            referencedRelation: "playlist_targets"
            referencedColumns: ["playlist_id"]
          },
          {
            foreignKeyName: "relationship_playlists_relationship_id_fkey"
            columns: ["relationship_id"]
            isOneToOne: false
            referencedRelation: "relationships"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "relationship_playlists_relationship_id_fkey"
            columns: ["relationship_id"]
            isOneToOne: false
            referencedRelation: "v_relationship_summary"
            referencedColumns: ["id"]
          },
        ]
      }
      relationship_shows: {
        Row: {
          created_at: string
          dj_name: string | null
          id: string
          relationship_id: string
          schedule: string | null
          show_name: string | null
          station_ref: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dj_name?: string | null
          id?: string
          relationship_id: string
          schedule?: string | null
          show_name?: string | null
          station_ref?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          dj_name?: string | null
          id?: string
          relationship_id?: string
          schedule?: string | null
          show_name?: string | null
          station_ref?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "relationship_shows_relationship_id_fkey"
            columns: ["relationship_id"]
            isOneToOne: false
            referencedRelation: "relationships"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "relationship_shows_relationship_id_fkey"
            columns: ["relationship_id"]
            isOneToOne: false
            referencedRelation: "v_relationship_summary"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "relationship_shows_station_ref_fkey"
            columns: ["station_ref"]
            isOneToOne: false
            referencedRelation: "relationship_stations"
            referencedColumns: ["id"]
          },
        ]
      }
      relationship_stations: {
        Row: {
          area_name: string | null
          band: string | null
          call_sign: string | null
          city: string | null
          country_code: string | null
          created_at: string
          frequency: string | null
          id: string
          is_active: boolean
          relationship_id: string
          station_id: string | null
          station_type: string | null
          timezone: string | null
          total_spins: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          area_name?: string | null
          band?: string | null
          call_sign?: string | null
          city?: string | null
          country_code?: string | null
          created_at?: string
          frequency?: string | null
          id?: string
          is_active?: boolean
          relationship_id: string
          station_id?: string | null
          station_type?: string | null
          timezone?: string | null
          total_spins?: number | null
          updated_at?: string
        }
        Update: {
          area_name?: string | null
          band?: string | null
          call_sign?: string | null
          city?: string | null
          country_code?: string | null
          created_at?: string
          frequency?: string | null
          id?: string
          is_active?: boolean
          relationship_id?: string
          station_id?: string | null
          station_type?: string | null
          timezone?: string | null
          total_spins?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "relationship_stations_relationship_id_fkey"
            columns: ["relationship_id"]
            isOneToOne: false
            referencedRelation: "relationships"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "relationship_stations_relationship_id_fkey"
            columns: ["relationship_id"]
            isOneToOne: false
            referencedRelation: "v_relationship_summary"
            referencedColumns: ["id"]
          },
        ]
      }
      relationships: {
        Row: {
          audience_size: number | null
          confidence_score: number | null
          contact_form: string | null
          created_at: string
          dedupe_key: string
          email: string | null
          facebook: string | null
          genres: string[] | null
          id: string
          instagram: string | null
          is_supporter: boolean
          last_active: string | null
          last_contact: string | null
          last_reply: string | null
          linkedin: string | null
          name: string | null
          notes: string | null
          organization: string | null
          outreach_status: string
          platform: string | null
          relationship_score: number
          relationship_type: Database["public"]["Enums"]["relationship_type"]
          spotify_owner_id: string | null
          territory: string | null
          tiktok: string | null
          updated_at: string
          website: string | null
          youtube: string | null
        }
        ComputedFields: never
        Insert: {
          audience_size?: number | null
          confidence_score?: number | null
          contact_form?: string | null
          created_at?: string
          dedupe_key: string
          email?: string | null
          facebook?: string | null
          genres?: string[] | null
          id?: string
          instagram?: string | null
          is_supporter?: boolean
          last_active?: string | null
          last_contact?: string | null
          last_reply?: string | null
          linkedin?: string | null
          name?: string | null
          notes?: string | null
          organization?: string | null
          outreach_status?: string
          platform?: string | null
          relationship_score?: number
          relationship_type?: Database["public"]["Enums"]["relationship_type"]
          spotify_owner_id?: string | null
          territory?: string | null
          tiktok?: string | null
          updated_at?: string
          website?: string | null
          youtube?: string | null
        }
        Update: {
          audience_size?: number | null
          confidence_score?: number | null
          contact_form?: string | null
          created_at?: string
          dedupe_key?: string
          email?: string | null
          facebook?: string | null
          genres?: string[] | null
          id?: string
          instagram?: string | null
          is_supporter?: boolean
          last_active?: string | null
          last_contact?: string | null
          last_reply?: string | null
          linkedin?: string | null
          name?: string | null
          notes?: string | null
          organization?: string | null
          outreach_status?: string
          platform?: string | null
          relationship_score?: number
          relationship_type?: Database["public"]["Enums"]["relationship_type"]
          spotify_owner_id?: string | null
          territory?: string | null
          tiktok?: string | null
          updated_at?: string
          website?: string | null
          youtube?: string | null
        }
        Relationships: []
      }
      rights_document_audit_events: {
        Row: {
          actor_kind: string
          actor_label: string
          actor_user_id: string | null
          created_at: string
          detail: NonNullable<Json>
          document_hash: string | null
          event_kind: string
          id: string
          split_sheet_id: string | null
          track_id: string | null
        }
        ComputedFields: never
        Insert: {
          actor_kind: string
          actor_label: string
          actor_user_id?: string | null
          created_at?: string
          detail?: NonNullable<Json>
          document_hash?: string | null
          event_kind: string
          id?: string
          split_sheet_id?: string | null
          track_id?: string | null
        }
        Update: {
          actor_kind?: string
          actor_label?: string
          actor_user_id?: string | null
          created_at?: string
          detail?: NonNullable<Json>
          document_hash?: string | null
          event_kind?: string
          id?: string
          split_sheet_id?: string | null
          track_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "rights_document_audit_events_split_sheet_id_fkey"
            columns: ["split_sheet_id"]
            isOneToOne: false
            referencedRelation: "split_sheets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rights_document_audit_events_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      smart_link_leads: {
        Row: {
          album_purchased: boolean | null
          album_purchased_at: string | null
          conversion_value: number | null
          converted: boolean | null
          converted_at: string | null
          created_at: string | null
          email: string
          id: string
          metadata: Json | null
          purchase_source: string | null
          shopify_order_id: string | null
          smart_link_id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          album_purchased?: boolean | null
          album_purchased_at?: string | null
          conversion_value?: number | null
          converted?: boolean | null
          converted_at?: string | null
          created_at?: string | null
          email: string
          id?: string
          metadata?: Json | null
          purchase_source?: string | null
          shopify_order_id?: string | null
          smart_link_id: string
          user_id?: string | null
        }
        Update: {
          album_purchased?: boolean | null
          album_purchased_at?: string | null
          conversion_value?: number | null
          converted?: boolean | null
          converted_at?: string | null
          created_at?: string | null
          email?: string
          id?: string
          metadata?: Json | null
          purchase_source?: string | null
          shopify_order_id?: string | null
          smart_link_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "smart_link_leads_smart_link_id_fkey"
            columns: ["smart_link_id"]
            isOneToOne: false
            referencedRelation: "smart_links"
            referencedColumns: ["id"]
          },
        ]
      }
      smart_links: {
        Row: {
          accordion_open_count: number
          background_color: string | null
          background_image_url: string | null
          bullet_point_1: string | null
          bullet_point_2: string | null
          bullet_point_3: string | null
          button_color: string | null
          button_text: string | null
          click_count: number | null
          conversion_count: number | null
          created_at: string | null
          cta_click_count: number
          description: string | null
          destination_url: string
          email_submit_count: number
          headline: string | null
          id: string
          image_url: string | null
          is_active: boolean | null
          metadata: Json | null
          og_image_url: string | null
          short_code: string | null
          show_email_form: boolean | null
          slug: string
          subheadline: string | null
          testimonial_author: string | null
          testimonial_text: string | null
          theme_preset: string | null
          thumbnail_url: string | null
          title: string
          updated_at: string | null
          user_id: string
          video_autoplay: boolean | null
          video_play_count: number
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          accordion_open_count?: number
          background_color?: string | null
          background_image_url?: string | null
          bullet_point_1?: string | null
          bullet_point_2?: string | null
          bullet_point_3?: string | null
          button_color?: string | null
          button_text?: string | null
          click_count?: number | null
          conversion_count?: number | null
          created_at?: string | null
          cta_click_count?: number
          description?: string | null
          destination_url: string
          email_submit_count?: number
          headline?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          metadata?: Json | null
          og_image_url?: string | null
          short_code?: string | null
          show_email_form?: boolean | null
          slug: string
          subheadline?: string | null
          testimonial_author?: string | null
          testimonial_text?: string | null
          theme_preset?: string | null
          thumbnail_url?: string | null
          title: string
          updated_at?: string | null
          user_id: string
          video_autoplay?: boolean | null
          video_play_count?: number
          video_url?: string | null
        }
        Update: {
          accordion_open_count?: number
          background_color?: string | null
          background_image_url?: string | null
          bullet_point_1?: string | null
          bullet_point_2?: string | null
          bullet_point_3?: string | null
          button_color?: string | null
          button_text?: string | null
          click_count?: number | null
          conversion_count?: number | null
          created_at?: string | null
          cta_click_count?: number
          description?: string | null
          destination_url?: string
          email_submit_count?: number
          headline?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          metadata?: Json | null
          og_image_url?: string | null
          short_code?: string | null
          show_email_form?: boolean | null
          slug?: string
          subheadline?: string | null
          testimonial_author?: string | null
          testimonial_text?: string | null
          theme_preset?: string | null
          thumbnail_url?: string | null
          title?: string
          updated_at?: string | null
          user_id?: string
          video_autoplay?: boolean | null
          video_play_count?: number
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "smart_links_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      social_engagement_queue: {
        Row: {
          action: string
          approved_at: string | null
          approved_by: string | null
          created_at: string
          dm_ref: string | null
          draft_text: string | null
          id: string
          ig_handle: string | null
          operator_brief: string | null
          performed_at: string | null
          performed_by: string | null
          platform: string
          playlist_id: string | null
          result: Json | null
          status: string
          target_url: string
        }
        ComputedFields: never
        Insert: {
          action: string
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          dm_ref?: string | null
          draft_text?: string | null
          id?: string
          ig_handle?: string | null
          operator_brief?: string | null
          performed_at?: string | null
          performed_by?: string | null
          platform: string
          playlist_id?: string | null
          result?: Json | null
          status?: string
          target_url: string
        }
        Update: {
          action?: string
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          dm_ref?: string | null
          draft_text?: string | null
          id?: string
          ig_handle?: string | null
          operator_brief?: string | null
          performed_at?: string | null
          performed_by?: string | null
          platform?: string
          playlist_id?: string | null
          result?: Json | null
          status?: string
          target_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "social_engagement_queue_playlist_id_fkey"
            columns: ["playlist_id"]
            isOneToOne: false
            referencedRelation: "playlist_targets"
            referencedColumns: ["playlist_id"]
          },
        ]
      }
      song_clips: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          audio_url: string | null
          created_at: string
          created_by: string | null
          end_seconds: number
          id: string
          label: string | null
          notes: string | null
          purpose: string | null
          start_seconds: number
          status: string
          track_id: string
          transcript: string | null
          updated_at: string
          waveform_url: string | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          audio_url?: string | null
          created_at?: string
          created_by?: string | null
          end_seconds: number
          id?: string
          label?: string | null
          notes?: string | null
          purpose?: string | null
          start_seconds: number
          status?: string
          track_id: string
          transcript?: string | null
          updated_at?: string
          waveform_url?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          audio_url?: string | null
          created_at?: string
          created_by?: string | null
          end_seconds?: number
          id?: string
          label?: string | null
          notes?: string | null
          purpose?: string | null
          start_seconds?: number
          status?: string
          track_id?: string
          transcript?: string | null
          updated_at?: string
          waveform_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "song_clips_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      song_dna_audit_events: {
        Row: {
          actor_kind: string
          actor_user_id: string | null
          created_at: string
          detail: NonNullable<Json>
          event_type: string
          from_state: string | null
          id: string
          song_dna_version_id: string
          to_state: string | null
          track_id: string
        }
        ComputedFields: never
        Insert: {
          actor_kind?: string
          actor_user_id?: string | null
          created_at?: string
          detail?: NonNullable<Json>
          event_type: string
          from_state?: string | null
          id?: string
          song_dna_version_id: string
          to_state?: string | null
          track_id: string
        }
        Update: {
          actor_kind?: string
          actor_user_id?: string | null
          created_at?: string
          detail?: NonNullable<Json>
          event_type?: string
          from_state?: string | null
          id?: string
          song_dna_version_id?: string
          to_state?: string | null
          track_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "song_dna_audit_events_song_dna_version_id_fkey"
            columns: ["song_dna_version_id"]
            isOneToOne: false
            referencedRelation: "song_dna_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "song_dna_audit_events_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      song_dna_versions: {
        Row: {
          approval_state: string
          approved_at: string | null
          approved_by: string | null
          approved_lanes: string[]
          bpm_hint: number | null
          context_tags: string[]
          created_at: string
          created_by: string | null
          energy_hint: number | null
          excluded_lanes: string[]
          id: string
          mood_tags: string[]
          notes: string | null
          payload: NonNullable<Json>
          primary_genre: string | null
          reference_artists: string[]
          rejected_at: string | null
          rejected_by: string | null
          rejection_reason: string | null
          sample_declaration: string
          secondary_genres: string[]
          short_pitch: string | null
          submitted_at: string | null
          sync_recommendation: string
          track_id: string
          updated_at: string
          version_number: number
        }
        ComputedFields: never
        Insert: {
          approval_state?: string
          approved_at?: string | null
          approved_by?: string | null
          approved_lanes?: string[]
          bpm_hint?: number | null
          context_tags?: string[]
          created_at?: string
          created_by?: string | null
          energy_hint?: number | null
          excluded_lanes?: string[]
          id?: string
          mood_tags?: string[]
          notes?: string | null
          payload?: NonNullable<Json>
          primary_genre?: string | null
          reference_artists?: string[]
          rejected_at?: string | null
          rejected_by?: string | null
          rejection_reason?: string | null
          sample_declaration?: string
          secondary_genres?: string[]
          short_pitch?: string | null
          submitted_at?: string | null
          sync_recommendation?: string
          track_id: string
          updated_at?: string
          version_number: number
        }
        Update: {
          approval_state?: string
          approved_at?: string | null
          approved_by?: string | null
          approved_lanes?: string[]
          bpm_hint?: number | null
          context_tags?: string[]
          created_at?: string
          created_by?: string | null
          energy_hint?: number | null
          excluded_lanes?: string[]
          id?: string
          mood_tags?: string[]
          notes?: string | null
          payload?: NonNullable<Json>
          primary_genre?: string | null
          reference_artists?: string[]
          rejected_at?: string | null
          rejected_by?: string | null
          rejection_reason?: string | null
          sample_declaration?: string
          secondary_genres?: string[]
          short_pitch?: string | null
          submitted_at?: string | null
          sync_recommendation?: string
          track_id?: string
          updated_at?: string
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "song_dna_versions_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      song_intelligence_profiles: {
        Row: {
          acousticness: number | null
          analysis_version: string | null
          bpm: number | null
          confidence: number | null
          created_at: string
          danceability: number | null
          energy: number | null
          genre_tags: string[]
          id: string
          instrumentalness: number | null
          mode: string | null
          mood_tags: string[]
          musical_key: string | null
          raw: NonNullable<Json>
          similar_artists: string[]
          sonic_descriptors: string[]
          source: string | null
          summary: string | null
          track_id: string
          updated_at: string
          valence: number | null
        }
        ComputedFields: never
        Insert: {
          acousticness?: number | null
          analysis_version?: string | null
          bpm?: number | null
          confidence?: number | null
          created_at?: string
          danceability?: number | null
          energy?: number | null
          genre_tags?: string[]
          id?: string
          instrumentalness?: number | null
          mode?: string | null
          mood_tags?: string[]
          musical_key?: string | null
          raw?: NonNullable<Json>
          similar_artists?: string[]
          sonic_descriptors?: string[]
          source?: string | null
          summary?: string | null
          track_id: string
          updated_at?: string
          valence?: number | null
        }
        Update: {
          acousticness?: number | null
          analysis_version?: string | null
          bpm?: number | null
          confidence?: number | null
          created_at?: string
          danceability?: number | null
          energy?: number | null
          genre_tags?: string[]
          id?: string
          instrumentalness?: number | null
          mode?: string | null
          mood_tags?: string[]
          musical_key?: string | null
          raw?: NonNullable<Json>
          similar_artists?: string[]
          sonic_descriptors?: string[]
          source?: string | null
          summary?: string | null
          track_id?: string
          updated_at?: string
          valence?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "song_intelligence_profiles_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: true
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      split_sheet_contributors: {
        Row: {
          confirmation_evidence_id: string | null
          confirmation_method: string | null
          confirmation_status: string
          confirmed_at: string | null
          confirmed_by: string | null
          contact_email: string | null
          contact_phone: string | null
          created_at: string
          id: string
          ipi_number: string | null
          legal_name: string | null
          notes: string | null
          ownership_side: string
          pro_affiliation: string | null
          professional_name: string | null
          publisher_name: string | null
          publishing_administrator: string | null
          role: string
          share_controlled: boolean | null
          sort_order: number
          split_percent: number | null
          split_sheet_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          confirmation_evidence_id?: string | null
          confirmation_method?: string | null
          confirmation_status?: string
          confirmed_at?: string | null
          confirmed_by?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          ipi_number?: string | null
          legal_name?: string | null
          notes?: string | null
          ownership_side?: string
          pro_affiliation?: string | null
          professional_name?: string | null
          publisher_name?: string | null
          publishing_administrator?: string | null
          role?: string
          share_controlled?: boolean | null
          sort_order?: number
          split_percent?: number | null
          split_sheet_id: string
          updated_at?: string
        }
        Update: {
          confirmation_evidence_id?: string | null
          confirmation_method?: string | null
          confirmation_status?: string
          confirmed_at?: string | null
          confirmed_by?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          ipi_number?: string | null
          legal_name?: string | null
          notes?: string | null
          ownership_side?: string
          pro_affiliation?: string | null
          professional_name?: string | null
          publisher_name?: string | null
          publishing_administrator?: string | null
          role?: string
          share_controlled?: boolean | null
          sort_order?: number
          split_percent?: number | null
          split_sheet_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "split_sheet_contributors_confirmation_evidence_id_fkey"
            columns: ["confirmation_evidence_id"]
            isOneToOne: false
            referencedRelation: "split_sheet_evidence"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "split_sheet_contributors_split_sheet_id_fkey"
            columns: ["split_sheet_id"]
            isOneToOne: false
            referencedRelation: "split_sheets"
            referencedColumns: ["id"]
          },
        ]
      }
      split_sheet_deliveries: {
        Row: {
          approval_identity: string | null
          approval_required: boolean
          authorized_by: string | null
          created_at: string
          delivered_by: string
          delivered_by_label: string
          delivery_channel: string
          delivery_error: string | null
          delivery_reason: string
          delivery_result: string
          document_hash: string
          document_kind: string
          document_storage_path: string | null
          document_version: number
          follow_up_required: boolean
          id: string
          idempotency_key: string | null
          provider_message_id: string | null
          provider_response: Json | null
          recipient_email: string | null
          recipient_name: string | null
          recipient_organization: string | null
          requested_by: string | null
          response_notes: string | null
          secure_link_expires_at: string | null
          split_sheet_id: string
          sync_opportunity_id: string | null
          sync_target_id: string | null
          track_id: string
        }
        ComputedFields: never
        Insert: {
          approval_identity?: string | null
          approval_required?: boolean
          authorized_by?: string | null
          created_at?: string
          delivered_by: string
          delivered_by_label: string
          delivery_channel?: string
          delivery_error?: string | null
          delivery_reason: string
          delivery_result?: string
          document_hash: string
          document_kind: string
          document_storage_path?: string | null
          document_version: number
          follow_up_required?: boolean
          id?: string
          idempotency_key?: string | null
          provider_message_id?: string | null
          provider_response?: Json | null
          recipient_email?: string | null
          recipient_name?: string | null
          recipient_organization?: string | null
          requested_by?: string | null
          response_notes?: string | null
          secure_link_expires_at?: string | null
          split_sheet_id: string
          sync_opportunity_id?: string | null
          sync_target_id?: string | null
          track_id: string
        }
        Update: {
          approval_identity?: string | null
          approval_required?: boolean
          authorized_by?: string | null
          created_at?: string
          delivered_by?: string
          delivered_by_label?: string
          delivery_channel?: string
          delivery_error?: string | null
          delivery_reason?: string
          delivery_result?: string
          document_hash?: string
          document_kind?: string
          document_storage_path?: string | null
          document_version?: number
          follow_up_required?: boolean
          id?: string
          idempotency_key?: string | null
          provider_message_id?: string | null
          provider_response?: Json | null
          recipient_email?: string | null
          recipient_name?: string | null
          recipient_organization?: string | null
          requested_by?: string | null
          response_notes?: string | null
          secure_link_expires_at?: string | null
          split_sheet_id?: string
          sync_opportunity_id?: string | null
          sync_target_id?: string | null
          track_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "split_sheet_deliveries_split_sheet_id_fkey"
            columns: ["split_sheet_id"]
            isOneToOne: false
            referencedRelation: "split_sheets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "split_sheet_deliveries_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      split_sheet_evidence: {
        Row: {
          created_at: string
          document_hash: string | null
          evidence_kind: string
          id: string
          mime_type: string | null
          notes: string | null
          object_bytes_sha256: string | null
          provider_reference: string | null
          signer_contributor_id: string | null
          split_sheet_id: string
          storage_path: string | null
          track_id: string
          uploaded_by: string | null
          verification_status: string
          verified_at: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document_hash?: string | null
          evidence_kind: string
          id?: string
          mime_type?: string | null
          notes?: string | null
          object_bytes_sha256?: string | null
          provider_reference?: string | null
          signer_contributor_id?: string | null
          split_sheet_id: string
          storage_path?: string | null
          track_id: string
          uploaded_by?: string | null
          verification_status?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          created_at?: string
          document_hash?: string | null
          evidence_kind?: string
          id?: string
          mime_type?: string | null
          notes?: string | null
          object_bytes_sha256?: string | null
          provider_reference?: string | null
          signer_contributor_id?: string | null
          split_sheet_id?: string
          storage_path?: string | null
          track_id?: string
          uploaded_by?: string | null
          verification_status?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "split_sheet_evidence_signer_contributor_id_fkey"
            columns: ["signer_contributor_id"]
            isOneToOne: false
            referencedRelation: "split_sheet_contributors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "split_sheet_evidence_split_sheet_id_fkey"
            columns: ["split_sheet_id"]
            isOneToOne: false
            referencedRelation: "split_sheets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "split_sheet_evidence_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      split_sheet_master_owners: {
        Row: {
          created_at: string
          evidence_reference: string | null
          id: string
          label_name: string | null
          legal_name: string
          may_license_master: boolean
          notes: string | null
          ownership_percent: number
          professional_name: string | null
          sort_order: number
          split_sheet_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evidence_reference?: string | null
          id?: string
          label_name?: string | null
          legal_name: string
          may_license_master?: boolean
          notes?: string | null
          ownership_percent: number
          professional_name?: string | null
          sort_order?: number
          split_sheet_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          evidence_reference?: string | null
          id?: string
          label_name?: string | null
          legal_name?: string
          may_license_master?: boolean
          notes?: string | null
          ownership_percent?: number
          professional_name?: string | null
          sort_order?: number
          split_sheet_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "split_sheet_master_owners_split_sheet_id_fkey"
            columns: ["split_sheet_id"]
            isOneToOne: false
            referencedRelation: "split_sheets"
            referencedColumns: ["id"]
          },
        ]
      }
      split_sheets: {
        Row: {
          action_items: NonNullable<Json>
          awaiting_confirmation_at: string | null
          composition_total_percent: number | null
          confirmation_summary: NonNullable<Json>
          created_at: string
          created_by: string | null
          dispute_reason: string | null
          document_hash: string | null
          document_kind: string
          document_mime: string | null
          document_storage_path: string | null
          fendi_approved_at: string | null
          fendi_approved_by: string | null
          fendi_reviewed_at: string | null
          fendi_reviewed_by: string | null
          finalized_at: string | null
          finalized_by: string | null
          generated_html: string | null
          id: string
          is_current: boolean
          master_controlled: boolean
          master_total_percent: number | null
          notes: string | null
          one_stop_master: boolean
          publishing_controlled: boolean
          rights_readiness: NonNullable<Json>
          status: string
          superseded_by: string | null
          title: string | null
          track_id: string
          updated_at: string
          updated_by: string | null
          version_number: number
        }
        ComputedFields: never
        Insert: {
          action_items?: NonNullable<Json>
          awaiting_confirmation_at?: string | null
          composition_total_percent?: number | null
          confirmation_summary?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          dispute_reason?: string | null
          document_hash?: string | null
          document_kind?: string
          document_mime?: string | null
          document_storage_path?: string | null
          fendi_approved_at?: string | null
          fendi_approved_by?: string | null
          fendi_reviewed_at?: string | null
          fendi_reviewed_by?: string | null
          finalized_at?: string | null
          finalized_by?: string | null
          generated_html?: string | null
          id?: string
          is_current?: boolean
          master_controlled?: boolean
          master_total_percent?: number | null
          notes?: string | null
          one_stop_master?: boolean
          publishing_controlled?: boolean
          rights_readiness?: NonNullable<Json>
          status?: string
          superseded_by?: string | null
          title?: string | null
          track_id: string
          updated_at?: string
          updated_by?: string | null
          version_number: number
        }
        Update: {
          action_items?: NonNullable<Json>
          awaiting_confirmation_at?: string | null
          composition_total_percent?: number | null
          confirmation_summary?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          dispute_reason?: string | null
          document_hash?: string | null
          document_kind?: string
          document_mime?: string | null
          document_storage_path?: string | null
          fendi_approved_at?: string | null
          fendi_approved_by?: string | null
          fendi_reviewed_at?: string | null
          fendi_reviewed_by?: string | null
          finalized_at?: string | null
          finalized_by?: string | null
          generated_html?: string | null
          id?: string
          is_current?: boolean
          master_controlled?: boolean
          master_total_percent?: number | null
          notes?: string | null
          one_stop_master?: boolean
          publishing_controlled?: boolean
          rights_readiness?: NonNullable<Json>
          status?: string
          superseded_by?: string | null
          title?: string | null
          track_id?: string
          updated_at?: string
          updated_by?: string | null
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "split_sheets_superseded_by_fkey"
            columns: ["superseded_by"]
            isOneToOne: false
            referencedRelation: "split_sheets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "split_sheets_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      sync_research_opportunities: {
        Row: {
          acceptance_policy_status: string | null
          associated_track_id: string | null
          batch_id: string | null
          compensation_known: string | null
          compensation_public: string | null
          created_at: string
          deadline: string | null
          dedupe_key: string | null
          discovered_by: string
          discovered_by_label: string
          drafted_by: string | null
          drafted_by_label: string | null
          exclusivity: string | null
          exclusivity_rights_warnings: string | null
          id: string
          media_type: string | null
          music_requirements: string | null
          no_eligible_track: boolean
          no_eligible_track_reason: string | null
          opportunity_type: string
          primary_source_url: string | null
          project_brief: string
          recommended_track_ids: string[]
          rights_requested: string | null
          song_dna_version_id: string | null
          source_evidence: string | null
          source_url: string | null
          status: string
          submission_requirements: string | null
          sync_target_id: string | null
          term: string | null
          territory: string | null
          updated_at: string
          usage_type: string | null
          verification_timestamp: string | null
          verified_by: string | null
          verified_by_label: string | null
        }
        ComputedFields: never
        Insert: {
          acceptance_policy_status?: string | null
          associated_track_id?: string | null
          batch_id?: string | null
          compensation_known?: string | null
          compensation_public?: string | null
          created_at?: string
          deadline?: string | null
          dedupe_key?: string | null
          discovered_by: string
          discovered_by_label: string
          drafted_by?: string | null
          drafted_by_label?: string | null
          exclusivity?: string | null
          exclusivity_rights_warnings?: string | null
          id?: string
          media_type?: string | null
          music_requirements?: string | null
          no_eligible_track?: boolean
          no_eligible_track_reason?: string | null
          opportunity_type?: string
          primary_source_url?: string | null
          project_brief: string
          recommended_track_ids?: string[]
          rights_requested?: string | null
          song_dna_version_id?: string | null
          source_evidence?: string | null
          source_url?: string | null
          status?: string
          submission_requirements?: string | null
          sync_target_id?: string | null
          term?: string | null
          territory?: string | null
          updated_at?: string
          usage_type?: string | null
          verification_timestamp?: string | null
          verified_by?: string | null
          verified_by_label?: string | null
        }
        Update: {
          acceptance_policy_status?: string | null
          associated_track_id?: string | null
          batch_id?: string | null
          compensation_known?: string | null
          compensation_public?: string | null
          created_at?: string
          deadline?: string | null
          dedupe_key?: string | null
          discovered_by?: string
          discovered_by_label?: string
          drafted_by?: string | null
          drafted_by_label?: string | null
          exclusivity?: string | null
          exclusivity_rights_warnings?: string | null
          id?: string
          media_type?: string | null
          music_requirements?: string | null
          no_eligible_track?: boolean
          no_eligible_track_reason?: string | null
          opportunity_type?: string
          primary_source_url?: string | null
          project_brief?: string
          recommended_track_ids?: string[]
          rights_requested?: string | null
          song_dna_version_id?: string | null
          source_evidence?: string | null
          source_url?: string | null
          status?: string
          submission_requirements?: string | null
          sync_target_id?: string | null
          term?: string | null
          territory?: string | null
          updated_at?: string
          usage_type?: string | null
          verification_timestamp?: string | null
          verified_by?: string | null
          verified_by_label?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sync_research_opportunities_associated_track_id_fkey"
            columns: ["associated_track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sync_research_opportunities_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "agh_handoff_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sync_research_opportunities_song_dna_fkey"
            columns: ["song_dna_version_id"]
            isOneToOne: false
            referencedRelation: "song_dna_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sync_research_opportunities_sync_target_id_fkey"
            columns: ["sync_target_id"]
            isOneToOne: false
            referencedRelation: "sync_research_targets"
            referencedColumns: ["id"]
          },
        ]
      }
      sync_research_pitch_drafts: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          approved_by_label: string | null
          batch_id: string | null
          body: string
          created_at: string
          drafted_by: string
          drafted_by_label: string
          escalated_to_fendi: boolean
          escalation_reason: string | null
          generated_by: string | null
          id: string
          opportunity_id: string
          provider_response: Json | null
          rejected_at: string | null
          rejected_by: string | null
          rejected_by_label: string | null
          rejection_reason: string | null
          response_checked_at: string | null
          response_checked_by: string | null
          response_checked_by_label: string | null
          response_notes: string | null
          response_status: string | null
          send_attempted_at: string | null
          send_idempotency_key: string | null
          song_dna_version_id: string | null
          status: string
          subject: string | null
          submission_channel: string | null
          submission_evidence: string | null
          submission_message_id: string | null
          submitted_at: string | null
          submitted_by: string | null
          submitted_by_label: string | null
          track_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          approved_by_label?: string | null
          batch_id?: string | null
          body: string
          created_at?: string
          drafted_by: string
          drafted_by_label: string
          escalated_to_fendi?: boolean
          escalation_reason?: string | null
          generated_by?: string | null
          id?: string
          opportunity_id: string
          provider_response?: Json | null
          rejected_at?: string | null
          rejected_by?: string | null
          rejected_by_label?: string | null
          rejection_reason?: string | null
          response_checked_at?: string | null
          response_checked_by?: string | null
          response_checked_by_label?: string | null
          response_notes?: string | null
          response_status?: string | null
          send_attempted_at?: string | null
          send_idempotency_key?: string | null
          song_dna_version_id?: string | null
          status?: string
          subject?: string | null
          submission_channel?: string | null
          submission_evidence?: string | null
          submission_message_id?: string | null
          submitted_at?: string | null
          submitted_by?: string | null
          submitted_by_label?: string | null
          track_id: string
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          approved_by_label?: string | null
          batch_id?: string | null
          body?: string
          created_at?: string
          drafted_by?: string
          drafted_by_label?: string
          escalated_to_fendi?: boolean
          escalation_reason?: string | null
          generated_by?: string | null
          id?: string
          opportunity_id?: string
          provider_response?: Json | null
          rejected_at?: string | null
          rejected_by?: string | null
          rejected_by_label?: string | null
          rejection_reason?: string | null
          response_checked_at?: string | null
          response_checked_by?: string | null
          response_checked_by_label?: string | null
          response_notes?: string | null
          response_status?: string | null
          send_attempted_at?: string | null
          send_idempotency_key?: string | null
          song_dna_version_id?: string | null
          status?: string
          subject?: string | null
          submission_channel?: string | null
          submission_evidence?: string | null
          submission_message_id?: string | null
          submitted_at?: string | null
          submitted_by?: string | null
          submitted_by_label?: string | null
          track_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sync_research_pitch_drafts_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "agh_handoff_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sync_research_pitch_drafts_opportunity_id_fkey"
            columns: ["opportunity_id"]
            isOneToOne: false
            referencedRelation: "sync_research_opportunities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sync_research_pitch_drafts_song_dna_fkey"
            columns: ["song_dna_version_id"]
            isOneToOne: false
            referencedRelation: "song_dna_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sync_research_pitch_drafts_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      sync_research_targets: {
        Row: {
          acceptance_policy_status: string | null
          associated_track_id: string | null
          batch_id: string | null
          company_name: string | null
          compensation_known: string | null
          contact_channel: string | null
          created_at: string
          date_verified: string | null
          dedupe_key: string
          discovered_by: string
          discovered_by_label: string
          discovery_profile_id: string | null
          exclusivity_rights_warnings: string | null
          genres_styles_sought: string[]
          id: string
          media_types: string[]
          official_url: string | null
          person_name: string | null
          primary_source_url: string | null
          role_category: string
          song_dna_version_id: string | null
          source_evidence: string | null
          status: string
          submission_policy: string | null
          target_type: string
          territories: string[]
          updated_at: string
          verification_timestamp: string | null
          verified_by: string | null
          verified_by_label: string | null
          verified_contact_path: string | null
        }
        ComputedFields: never
        Insert: {
          acceptance_policy_status?: string | null
          associated_track_id?: string | null
          batch_id?: string | null
          company_name?: string | null
          compensation_known?: string | null
          contact_channel?: string | null
          created_at?: string
          date_verified?: string | null
          dedupe_key: string
          discovered_by: string
          discovered_by_label: string
          discovery_profile_id?: string | null
          exclusivity_rights_warnings?: string | null
          genres_styles_sought?: string[]
          id?: string
          media_types?: string[]
          official_url?: string | null
          person_name?: string | null
          primary_source_url?: string | null
          role_category: string
          song_dna_version_id?: string | null
          source_evidence?: string | null
          status?: string
          submission_policy?: string | null
          target_type?: string
          territories?: string[]
          updated_at?: string
          verification_timestamp?: string | null
          verified_by?: string | null
          verified_by_label?: string | null
          verified_contact_path?: string | null
        }
        Update: {
          acceptance_policy_status?: string | null
          associated_track_id?: string | null
          batch_id?: string | null
          company_name?: string | null
          compensation_known?: string | null
          contact_channel?: string | null
          created_at?: string
          date_verified?: string | null
          dedupe_key?: string
          discovered_by?: string
          discovered_by_label?: string
          discovery_profile_id?: string | null
          exclusivity_rights_warnings?: string | null
          genres_styles_sought?: string[]
          id?: string
          media_types?: string[]
          official_url?: string | null
          person_name?: string | null
          primary_source_url?: string | null
          role_category?: string
          song_dna_version_id?: string | null
          source_evidence?: string | null
          status?: string
          submission_policy?: string | null
          target_type?: string
          territories?: string[]
          updated_at?: string
          verification_timestamp?: string | null
          verified_by?: string | null
          verified_by_label?: string | null
          verified_contact_path?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sync_research_targets_associated_track_id_fkey"
            columns: ["associated_track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sync_research_targets_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "agh_handoff_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sync_research_targets_discovery_profile_fkey"
            columns: ["discovery_profile_id"]
            isOneToOne: false
            referencedRelation: "discovery_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sync_research_targets_song_dna_fkey"
            columns: ["song_dna_version_id"]
            isOneToOne: false
            referencedRelation: "song_dna_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      system_logs: {
        Row: {
          created_at: string | null
          duration_ms: number | null
          id: string
          message: string | null
          metadata: Json | null
          process_name: string
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          duration_ms?: number | null
          id?: string
          message?: string | null
          metadata?: Json | null
          process_name: string
          status?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          duration_ms?: number | null
          id?: string
          message?: string | null
          metadata?: Json | null
          process_name?: string
          status?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "system_logs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      telegram_sends: {
        Row: {
          batch_label: string | null
          campaign_id: string | null
          error_code: string | null
          error_message: string | null
          id: string
          metadata: Json | null
          recipient_chat_id: string
          sent_at: string
          status: string
          subscriber_id: string | null
          telegram_message_id: string | null
          test_send: boolean
        }
        ComputedFields: never
        Insert: {
          batch_label?: string | null
          campaign_id?: string | null
          error_code?: string | null
          error_message?: string | null
          id?: string
          metadata?: Json | null
          recipient_chat_id: string
          sent_at?: string
          status: string
          subscriber_id?: string | null
          telegram_message_id?: string | null
          test_send?: boolean
        }
        Update: {
          batch_label?: string | null
          campaign_id?: string | null
          error_code?: string | null
          error_message?: string | null
          id?: string
          metadata?: Json | null
          recipient_chat_id?: string
          sent_at?: string
          status?: string
          subscriber_id?: string | null
          telegram_message_id?: string | null
          test_send?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "telegram_sends_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "email_campaign_stats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "telegram_sends_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "email_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "telegram_sends_subscriber_id_fkey"
            columns: ["subscriber_id"]
            isOneToOne: false
            referencedRelation: "telegram_subscribers"
            referencedColumns: ["id"]
          },
        ]
      }
      telegram_signup_tokens: {
        Row: {
          consumed_at: string | null
          consumed_chat_id: string | null
          consumed_subscriber_id: string | null
          created_at: string
          email: string | null
          expires_at: string
          fbclid: string | null
          ip_hash: string | null
          meta_fbc: string | null
          meta_fbp: string | null
          metadata: Json | null
          smart_link_slug: string | null
          token: string
          user_agent: string | null
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
        }
        ComputedFields: never
        Insert: {
          consumed_at?: string | null
          consumed_chat_id?: string | null
          consumed_subscriber_id?: string | null
          created_at?: string
          email?: string | null
          expires_at?: string
          fbclid?: string | null
          ip_hash?: string | null
          meta_fbc?: string | null
          meta_fbp?: string | null
          metadata?: Json | null
          smart_link_slug?: string | null
          token: string
          user_agent?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Update: {
          consumed_at?: string | null
          consumed_chat_id?: string | null
          consumed_subscriber_id?: string | null
          created_at?: string
          email?: string | null
          expires_at?: string
          fbclid?: string | null
          ip_hash?: string | null
          meta_fbc?: string | null
          meta_fbp?: string | null
          metadata?: Json | null
          smart_link_slug?: string | null
          token?: string
          user_agent?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "telegram_signup_tokens_consumed_subscriber_id_fkey"
            columns: ["consumed_subscriber_id"]
            isOneToOne: false
            referencedRelation: "telegram_subscribers"
            referencedColumns: ["id"]
          },
        ]
      }
      telegram_subscribers: {
        Row: {
          block_count: number
          contact_id: string | null
          created_at: string
          first_name: string | null
          id: string
          language_code: string | null
          metadata: Json | null
          source_smart_link: string | null
          subscribed: boolean
          subscribed_at: string
          telegram_chat_id: string
          telegram_username: string | null
          unsubscribed_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          block_count?: number
          contact_id?: string | null
          created_at?: string
          first_name?: string | null
          id?: string
          language_code?: string | null
          metadata?: Json | null
          source_smart_link?: string | null
          subscribed?: boolean
          subscribed_at?: string
          telegram_chat_id: string
          telegram_username?: string | null
          unsubscribed_at?: string | null
          updated_at?: string
        }
        Update: {
          block_count?: number
          contact_id?: string | null
          created_at?: string
          first_name?: string | null
          id?: string
          language_code?: string | null
          metadata?: Json | null
          source_smart_link?: string | null
          subscribed?: boolean
          subscribed_at?: string
          telegram_chat_id?: string
          telegram_username?: string | null
          unsubscribed_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "telegram_subscribers_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "email_contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      telegram_webhook_processed_updates: {
        Row: {
          received_at: string
          update_id: number
        }
        ComputedFields: never
        Insert: {
          received_at?: string
          update_id: number
        }
        Update: {
          received_at?: string
          update_id?: number
        }
        Relationships: []
      }
      track_categories: {
        Row: {
          category_id: string
          track_id: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          track_id: string
        }
        Update: {
          category_id?: string
          track_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "track_categories_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "track_categories_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      tracks: {
        Row: {
          aggregator: string
          apple_music_url: string | null
          approved_song_dna_version_id: string | null
          assets_ready: boolean
          created_at: string
          current_split_sheet_id: string | null
          default_tone: string
          duration_seconds: number | null
          eligibility_reason: string | null
          eligibility_set_at: string | null
          eligibility_set_by: string | null
          eligibility_si_version: string | null
          eligibility_source: string | null
          genre_stamp: string
          has_sample: string
          id: string
          is_month1_sync_default: boolean
          isrc: string | null
          name: string
          notes: string | null
          outreach_eligibility: Database["public"]["Enums"]["outreach_eligibility"]
          pitch_angle: string | null
          publishing_ready: boolean
          reference_artists: string[]
          release_date: string | null
          sample_declaration_approved_at: string | null
          sample_declaration_approved_by: string | null
          sample_exception_resolved: boolean
          short_pitch: string | null
          soundcloud_url: string | null
          split_sheet_delivery_policy: string
          splits_ready: boolean
          splits_ready_legacy: boolean | null
          splits_ready_source: string
          spotify_url: string | null
          status: string
          sync_approved_at: string | null
          sync_approved_by: string | null
          sync_eligible: boolean
          sync_eligible_blockers: string[]
          sync_eligible_computed_at: string | null
          unresolved_rights_exception: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          aggregator?: string
          apple_music_url?: string | null
          approved_song_dna_version_id?: string | null
          assets_ready?: boolean
          created_at?: string
          current_split_sheet_id?: string | null
          default_tone?: string
          duration_seconds?: number | null
          eligibility_reason?: string | null
          eligibility_set_at?: string | null
          eligibility_set_by?: string | null
          eligibility_si_version?: string | null
          eligibility_source?: string | null
          genre_stamp?: string
          has_sample?: string
          id?: string
          is_month1_sync_default?: boolean
          isrc?: string | null
          name: string
          notes?: string | null
          outreach_eligibility?: Database["public"]["Enums"]["outreach_eligibility"]
          pitch_angle?: string | null
          publishing_ready?: boolean
          reference_artists?: string[]
          release_date?: string | null
          sample_declaration_approved_at?: string | null
          sample_declaration_approved_by?: string | null
          sample_exception_resolved?: boolean
          short_pitch?: string | null
          soundcloud_url?: string | null
          split_sheet_delivery_policy?: string
          splits_ready?: boolean
          splits_ready_legacy?: boolean | null
          splits_ready_source?: string
          spotify_url?: string | null
          status?: string
          sync_approved_at?: string | null
          sync_approved_by?: string | null
          sync_eligible?: boolean
          sync_eligible_blockers?: string[]
          sync_eligible_computed_at?: string | null
          unresolved_rights_exception?: boolean
          updated_at?: string
        }
        Update: {
          aggregator?: string
          apple_music_url?: string | null
          approved_song_dna_version_id?: string | null
          assets_ready?: boolean
          created_at?: string
          current_split_sheet_id?: string | null
          default_tone?: string
          duration_seconds?: number | null
          eligibility_reason?: string | null
          eligibility_set_at?: string | null
          eligibility_set_by?: string | null
          eligibility_si_version?: string | null
          eligibility_source?: string | null
          genre_stamp?: string
          has_sample?: string
          id?: string
          is_month1_sync_default?: boolean
          isrc?: string | null
          name?: string
          notes?: string | null
          outreach_eligibility?: Database["public"]["Enums"]["outreach_eligibility"]
          pitch_angle?: string | null
          publishing_ready?: boolean
          reference_artists?: string[]
          release_date?: string | null
          sample_declaration_approved_at?: string | null
          sample_declaration_approved_by?: string | null
          sample_exception_resolved?: boolean
          short_pitch?: string | null
          soundcloud_url?: string | null
          split_sheet_delivery_policy?: string
          splits_ready?: boolean
          splits_ready_legacy?: boolean | null
          splits_ready_source?: string
          spotify_url?: string | null
          status?: string
          sync_approved_at?: string | null
          sync_approved_by?: string | null
          sync_eligible?: boolean
          sync_eligible_blockers?: string[]
          sync_eligible_computed_at?: string | null
          unresolved_rights_exception?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tracks_approved_song_dna_version_id_fkey"
            columns: ["approved_song_dna_version_id"]
            isOneToOne: false
            referencedRelation: "song_dna_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tracks_current_split_sheet_id_fkey"
            columns: ["current_split_sheet_id"]
            isOneToOne: false
            referencedRelation: "split_sheets"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          granted_at: string
          granted_by: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          granted_at?: string
          granted_by?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          granted_at?: string
          granted_by?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      youtube_share_campaigns: {
        Row: {
          campaign_type: string
          content_guardrails: string | null
          created_at: string
          id: string
          notes: string | null
          status: string
          track_id: string | null
          track_label: string
          updated_at: string
          youtube_video_id: string | null
        }
        ComputedFields: never
        Insert: {
          campaign_type?: string
          content_guardrails?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          status?: string
          track_id?: string | null
          track_label: string
          updated_at?: string
          youtube_video_id?: string | null
        }
        Update: {
          campaign_type?: string
          content_guardrails?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          status?: string
          track_id?: string | null
          track_label?: string
          updated_at?: string
          youtube_video_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "youtube_share_campaigns_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      youtube_share_events: {
        Row: {
          campaign_id: string
          created_at: string
          id: string
          moment_id: string | null
          notes: string | null
          observed_at: string | null
          rejected_reason: string | null
          share_type: string
          share_url: string | null
          target_id: string
          updated_at: string
          verification_status: string
          verified_at: string | null
          verified_by: string | null
          verified_by_label: string | null
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          id?: string
          moment_id?: string | null
          notes?: string | null
          observed_at?: string | null
          rejected_reason?: string | null
          share_type?: string
          share_url?: string | null
          target_id: string
          updated_at?: string
          verification_status?: string
          verified_at?: string | null
          verified_by?: string | null
          verified_by_label?: string | null
        }
        Update: {
          campaign_id?: string
          created_at?: string
          id?: string
          moment_id?: string | null
          notes?: string | null
          observed_at?: string | null
          rejected_reason?: string | null
          share_type?: string
          share_url?: string | null
          target_id?: string
          updated_at?: string
          verification_status?: string
          verified_at?: string | null
          verified_by?: string | null
          verified_by_label?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "youtube_share_events_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "youtube_share_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "youtube_share_events_moment_id_fkey"
            columns: ["moment_id"]
            isOneToOne: false
            referencedRelation: "youtube_share_moments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "youtube_share_events_target_id_fkey"
            columns: ["target_id"]
            isOneToOne: false
            referencedRelation: "youtube_share_targets"
            referencedColumns: ["id"]
          },
        ]
      }
      youtube_share_metrics: {
        Row: {
          campaign_id: string
          captured_at: string
          comments: number | null
          created_at: string
          id: string
          impressions: number | null
          likes: number | null
          notes: string | null
          share_event_id: string | null
          source: string
          target_id: string | null
          views: number | null
          window_label: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          captured_at?: string
          comments?: number | null
          created_at?: string
          id?: string
          impressions?: number | null
          likes?: number | null
          notes?: string | null
          share_event_id?: string | null
          source?: string
          target_id?: string | null
          views?: number | null
          window_label: string
        }
        Update: {
          campaign_id?: string
          captured_at?: string
          comments?: number | null
          created_at?: string
          id?: string
          impressions?: number | null
          likes?: number | null
          notes?: string | null
          share_event_id?: string | null
          source?: string
          target_id?: string | null
          views?: number | null
          window_label?: string
        }
        Relationships: [
          {
            foreignKeyName: "youtube_share_metrics_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "youtube_share_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "youtube_share_metrics_share_event_id_fkey"
            columns: ["share_event_id"]
            isOneToOne: false
            referencedRelation: "youtube_share_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "youtube_share_metrics_target_id_fkey"
            columns: ["target_id"]
            isOneToOne: false
            referencedRelation: "youtube_share_targets"
            referencedColumns: ["id"]
          },
        ]
      }
      youtube_share_moments: {
        Row: {
          angle: string | null
          audience_segment: string | null
          campaign_id: string
          created_at: string
          id: string
          is_primary: boolean
          sort_rank: number
          suggested_caption: string | null
          timestamp_label: string | null
          timestamp_seconds: number | null
          updated_at: string
          why_audience_cares: string | null
        }
        ComputedFields: never
        Insert: {
          angle?: string | null
          audience_segment?: string | null
          campaign_id: string
          created_at?: string
          id?: string
          is_primary?: boolean
          sort_rank?: number
          suggested_caption?: string | null
          timestamp_label?: string | null
          timestamp_seconds?: number | null
          updated_at?: string
          why_audience_cares?: string | null
        }
        Update: {
          angle?: string | null
          audience_segment?: string | null
          campaign_id?: string
          created_at?: string
          id?: string
          is_primary?: boolean
          sort_rank?: number
          suggested_caption?: string | null
          timestamp_label?: string | null
          timestamp_seconds?: number | null
          updated_at?: string
          why_audience_cares?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "youtube_share_moments_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "youtube_share_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      youtube_share_outreach: {
        Row: {
          campaign_id: string
          channel: string
          contacted_at: string | null
          created_at: string
          id: string
          message_body: string | null
          moment_id: string | null
          offer_type: string
          responded_at: string | null
          response_notes: string | null
          status: string
          suggested_caption: string | null
          target_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          channel?: string
          contacted_at?: string | null
          created_at?: string
          id?: string
          message_body?: string | null
          moment_id?: string | null
          offer_type?: string
          responded_at?: string | null
          response_notes?: string | null
          status?: string
          suggested_caption?: string | null
          target_id: string
          updated_at?: string
        }
        Update: {
          campaign_id?: string
          channel?: string
          contacted_at?: string | null
          created_at?: string
          id?: string
          message_body?: string | null
          moment_id?: string | null
          offer_type?: string
          responded_at?: string | null
          response_notes?: string | null
          status?: string
          suggested_caption?: string | null
          target_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "youtube_share_outreach_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "youtube_share_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "youtube_share_outreach_moment_id_fkey"
            columns: ["moment_id"]
            isOneToOne: false
            referencedRelation: "youtube_share_moments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "youtube_share_outreach_target_id_fkey"
            columns: ["target_id"]
            isOneToOne: false
            referencedRelation: "youtube_share_targets"
            referencedColumns: ["id"]
          },
        ]
      }
      youtube_share_targets: {
        Row: {
          activity_score: number | null
          audience_fit_score: number | null
          authenticity_score: number | null
          campaign_id: string
          category: string | null
          channel_name: string
          channel_url: string | null
          channel_youtube_id: string | null
          created_at: string
          discovered_by: string | null
          disqualified_reason: string | null
          estimated_impact_score: number | null
          funnel_stage: string
          id: string
          notes: string | null
          qualification_status: string
          share_probability_score: number | null
          subscriber_count: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activity_score?: number | null
          audience_fit_score?: number | null
          authenticity_score?: number | null
          campaign_id: string
          category?: string | null
          channel_name: string
          channel_url?: string | null
          channel_youtube_id?: string | null
          created_at?: string
          discovered_by?: string | null
          disqualified_reason?: string | null
          estimated_impact_score?: number | null
          funnel_stage?: string
          id?: string
          notes?: string | null
          qualification_status?: string
          share_probability_score?: number | null
          subscriber_count?: number | null
          updated_at?: string
        }
        Update: {
          activity_score?: number | null
          audience_fit_score?: number | null
          authenticity_score?: number | null
          campaign_id?: string
          category?: string | null
          channel_name?: string
          channel_url?: string | null
          channel_youtube_id?: string | null
          created_at?: string
          discovered_by?: string | null
          disqualified_reason?: string | null
          estimated_impact_score?: number | null
          funnel_stage?: string
          id?: string
          notes?: string | null
          qualification_status?: string
          share_probability_score?: number | null
          subscriber_count?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "youtube_share_targets_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "youtube_share_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      agh_paid_for_fendi_queue: {
        Row: {
          batch_id: string | null
          curator_email: string | null
          curator_name: string | null
          follower_count: number | null
          form_cost: string | null
          form_url: string | null
          handoff_record_id: string | null
          hold: Json | null
          lane: string | null
          playlist_name: string | null
          playlist_target_id: string | null
          queue_state: string | null
          submission_channel: string | null
          submission_cost: string | null
          submission_url: string | null
          track_id: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "agh_handoff_records_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "agh_handoff_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agh_handoff_records_playlist_target_fkey"
            columns: ["playlist_target_id"]
            isOneToOne: false
            referencedRelation: "playlist_targets"
            referencedColumns: ["playlist_id"]
          },
          {
            foreignKeyName: "agh_handoff_records_track_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      email_campaign_stats: {
        Row: {
          completed_at: string | null
          created_at: string | null
          from_email: string | null
          id: string | null
          last_send_at: string | null
          name: string | null
          real_failed: number | null
          real_sent: number | null
          slug: string | null
          started_at: string | null
          status: string | null
          test_sends: number | null
          total_failed: number | null
          total_sent: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      telegram_campaign_send_summary: {
        Row: {
          blocked_count: number | null
          campaign_id: string | null
          failed_count: number | null
          first_attempt_at: string | null
          last_attempt_at: string | null
          sent_count: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "telegram_sends_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "email_campaign_stats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "telegram_sends_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "email_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      telegram_inner_circle_stats: {
        Row: {
          blocks_30d: number | null
          sends_failed_30d: number | null
          sends_succeeded_30d: number | null
          subscribers_active: number | null
          subscribers_added_30d: number | null
          subscribers_added_7d: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      telegram_subscribers_by_source: {
        Row: {
          active_subscribers: number | null
          source_smart_link: string | null
          total: number | null
          unsubscribed: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_relationship_summary: {
        Row: {
          audience_size: number | null
          confidence_score: number | null
          created_at: string | null
          email: string | null
          genres: string[] | null
          id: string | null
          instagram: string | null
          is_supporter: boolean | null
          last_active: string | null
          last_contact: string | null
          last_reply: string | null
          name: string | null
          organization: string | null
          outreach_status: string | null
          placement_count: number | null
          platform: string | null
          playlist_count: number | null
          relationship_score: number | null
          relationship_type:
            | Database["public"]["Enums"]["relationship_type"]
            | null
          territory: string | null
          updated_at: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          audience_size?: number | null
          confidence_score?: number | null
          created_at?: string | null
          email?: string | null
          genres?: string[] | null
          id?: string | null
          instagram?: string | null
          is_supporter?: boolean | null
          last_active?: string | null
          last_contact?: string | null
          last_reply?: string | null
          name?: string | null
          organization?: string | null
          outreach_status?: string | null
          placement_count?: never
          platform?: string | null
          playlist_count?: never
          relationship_score?: number | null
          relationship_type?:
            | Database["public"]["Enums"]["relationship_type"]
            | null
          territory?: string | null
          updated_at?: string | null
          website?: string | null
        }
        Update: {
          audience_size?: number | null
          confidence_score?: number | null
          created_at?: string | null
          email?: string | null
          genres?: string[] | null
          id?: string | null
          instagram?: string | null
          is_supporter?: boolean | null
          last_active?: string | null
          last_contact?: string | null
          last_reply?: string | null
          name?: string | null
          organization?: string | null
          outreach_status?: string | null
          placement_count?: never
          platform?: string | null
          playlist_count?: never
          relationship_score?: number | null
          relationship_type?:
            | Database["public"]["Enums"]["relationship_type"]
            | null
          territory?: string | null
          updated_at?: string | null
          website?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      _split_sheet_validate_contributor_set: {
        Args: { p_composition: Json; p_master: Json }
        Returns: Json
      }
      advance_agh_handoff_batch: {
        Args: {
          p_batch_id: string
          p_expected_state: string
          p_next_state: string
          p_stamps?: Json
        }
        Returns: Json
      }
      agh_age_pending_handoff_records: {
        Args: { p_dry_run?: boolean; p_max_age?: string }
        Returns: Json
      }
      agh_backfill_email_handoff_sent: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      agh_backfill_handoff_batch_sent: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      agh_compose_rejection_reason: {
        Args: { p_codes: Json; p_reason: string }
        Returns: string
      }
      agh_contact_policy: {
        Args: { p_channel?: string; p_target: string; p_track: string }
        Returns: Json
      }
      agh_curator_form_key: { Args: { p_url: string }; Returns: string }
      agh_curator_ig_key: {
        Args: { p_account: string; p_instagram: string }
        Returns: string
      }
      agh_daily_ops_fk_preflight: {
        Args: Record<PropertyKey, never>
        Returns: {
          check_name: string
          orphan_count: number
          sample_ids: string
        }[]
      }
      agh_decided_handoff_rollup_target: {
        Args: {
          p_approved: number
          p_awaiting: number
          p_awaiting_import: number
          p_imported: number
          p_rejected: number
          p_reviewed: number
          p_sent: number
          p_total: number
        }
        Returns: string
      }
      agh_email_handoff_packet_merge: {
        Args: {
          p_curator_email: string
          p_email_sendable: boolean
          p_outreach_draft_id: string
          p_packet: Json
          p_strip_copy?: boolean
        }
        Returns: Json
      }
      agh_evidence_has_paid_signal: {
        Args: { p_text: string }
        Returns: boolean
      }
      agh_fit_rejection_requeue: { Args: { p_apply?: boolean }; Returns: Json }
      agh_fit_requeue_reason_safe: {
        Args: { p_packet: Json; p_reason: string }
        Returns: boolean
      }
      agh_handoff_backlog_maintenance: {
        Args: { p_dry_run?: boolean }
        Returns: Json
      }
      agh_handoff_state_audit: {
        Args: { p_batch_ids?: string[] }
        Returns: Json
      }
      agh_host_is_paid_platform: { Args: { p_host: string }; Returns: boolean }
      agh_log_candidate_evaluation: {
        Args: {
          p_business_date: string
          p_created_target: boolean
          p_identity_key: string
          p_outcome: string
          p_playlist_target_id: string
          p_reason_code: string
          p_track_id: string
        }
        Returns: undefined
      }
      agh_materialize_email_handoff_drafts: {
        Args: { p_batch_id?: string; p_dry_run?: boolean; p_track_id?: string }
        Returns: Json
      }
      agh_mcp_compensate_inventory_attempt: {
        Args: { p_batch_id: string; p_draft_ids: string[] }
        Returns: Json
      }
      agh_mcp_consume_oauth_code: {
        Args: {
          p_access_expires_at: string
          p_access_token_hash: string
          p_client_id: string
          p_code_hash: string
          p_expected_challenge: string
          p_redirect_uri: string
          p_refresh_expires_at: string
          p_refresh_token_hash: string
        }
        Returns: Json
      }
      agh_mcp_delete_empty_handoff_batch: {
        Args: { p_batch_id: string }
        Returns: Json
      }
      agh_mcp_delete_orphan_drafts: {
        Args: { p_keys: string[] }
        Returns: Json
      }
      agh_mcp_handoff_open_pair_duplicate_report: {
        Args: Record<PropertyKey, never>
        Returns: {
          duplicate_count: number
          playlist_target_id: string
          sample_batch_ids: string[]
          sample_queue_states: string[]
          sample_record_ids: string[]
          song_dna_version_id: string
          submission_channel: string
          track_id: string
        }[]
      }
      agh_mcp_handoff_open_pair_reconcile_plan: {
        Args: Record<PropertyKey, never>
        Returns: {
          keep_created_at: string
          keep_record_id: string
          playlist_target_id: string
          retire_created_at: string
          retire_record_id: string
          song_dna_version_id: string
          submission_channel: string
          suggested_action: string
          track_id: string
        }[]
      }
      agh_mcp_lookup_inventory_pair: {
        Args: {
          p_channel: string
          p_playlist_id: string
          p_song_dna_version_id: string
          p_track_id: string
        }
        Returns: Json
      }
      agh_mcp_oauth_cleanup_expired: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      agh_mcp_persist_playlist_inventory: {
        Args: {
          p_attr: Json
          p_items: Json
          p_song_dna_version_id: string
          p_track_id: string
        }
        Returns: Json
      }
      agh_mcp_rotate_oauth_refresh: {
        Args: {
          p_access_expires_at: string
          p_client_id: string
          p_new_access_token_hash: string
          p_new_refresh_token_hash: string
          p_refresh_token_hash: string
        }
        Returns: Json
      }
      agh_pipeline_health: { Args: Record<PropertyKey, never>; Returns: Json }
      agh_pipeline_quota: { Args: { p_track?: string }; Returns: Json }
      agh_positive_submission_fee: {
        Args: {
          p_email: string
          p_evidence: string
          p_form_cost: string
          p_form_url: string
          p_fraud_verdict: string
          p_pitch_status: string
          p_submission_cost: string
          p_submission_method: string
          p_submission_url: string
          p_website: string
        }
        Returns: boolean
      }
      agh_promote_claude_ready_batches: {
        Args: {
          p_batch_ids?: string[]
          p_business_date?: string
          p_dry_run?: boolean
        }
        Returns: Json
      }
      agh_raise_contact_policy: { Args: { p_policy: Json }; Returns: undefined }
      agh_record_can_approve: { Args: { p_id: string }; Returns: Json }
      agh_requeue_contact_cooldown: {
        Args: { p_target: string; p_track: string }
        Returns: boolean
      }
      agh_resolve_playlist_alias: { Args: { p_id: string }; Returns: string }
      agh_review_handoff_records: {
        Args: {
          p_actor: string
          p_actor_label: string
          p_batch_id: string
          p_decisions: Json
        }
        Returns: Json
      }
      agh_rollup_decided_handoff_batch: {
        Args: {
          p_actor?: string
          p_actor_label?: string
          p_apply?: boolean
          p_batch_id: string
        }
        Returns: Json
      }
      agh_route_failure_code: {
        Args: {
          p_channel: string
          p_curator_email: string
          p_form_evidence: string
          p_form_url: string
          p_ig_account: string
          p_ig_evidence: string
          p_is_active?: boolean
          p_path_verified: boolean
          p_route_method?: string
          p_source_url?: string
          p_submission_url: string
          p_verification_status: string
        }
        Returns: string
      }
      agh_route_hold_audit: { Args: { p_apply?: boolean }; Returns: Json }
      agh_route_hold_records: {
        Args: { p_held_by?: string; p_items: Json }
        Returns: Json
      }
      agh_route_recertify_targets: {
        Args: { p_apply?: boolean }
        Returns: Json
      }
      agh_spotify_key_alias_report: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      agh_spotify_owner_key: {
        Args: { p_context: Json; p_owner: string }
        Returns: string
      }
      agh_spotify_playlist_key: { Args: { p_id: string }; Returns: string }
      agh_sync_assert_track_allowlisted: {
        Args: { p_track_id: string; p_track_name: string }
        Returns: undefined
      }
      agh_sync_song_allowlist: {
        Args: Record<PropertyKey, never>
        Returns: string[]
      }
      agh_sync_target_positive_fee: {
        Args: {
          p_company: string
          p_compensation: string
          p_contact: string
          p_evidence: string
          p_policy: string
          p_url: string
        }
        Returns: boolean
      }
      agh_sync_track_allowlisted: {
        Args: { p_track_id: string; p_track_name: string }
        Returns: boolean
      }
      agh_terms_status_at_send: {
        Args: { p_submission_cost: string }
        Returns: string
      }
      agh_text_has_submission_fee: {
        Args: { p_text: string }
        Returns: boolean
      }
      agh_update_pitch_response: {
        Args: { p_actor: string; p_id: string; p_patch: Json }
        Returns: Json
      }
      agh_url_host: { Args: { p_value: string }; Returns: string }
      bridge_upsert_email_contact: {
        Args: {
          p_email: string
          p_extra_tags: string[]
          p_first_name: string
          p_source: string
        }
        Returns: string
      }
      create_split_sheet_version: {
        Args: {
          p_actor_kind?: string
          p_actor_label?: string
          p_actor_user_id?: string
          p_composition: Json
          p_document_hash?: string
          p_generated_html?: string
          p_master?: Json
          p_master_controlled?: boolean
          p_notes?: string
          p_one_stop_master?: boolean
          p_publishing_controlled?: boolean
          p_title?: string
          p_track_id: string
        }
        Returns: Json
      }
      decrypt_token: { Args: { encrypted_token: string }; Returns: string }
      encrypt_token: { Args: { token: string }; Returns: string }
      finalize_split_sheet_version: {
        Args: {
          p_actor_kind: string
          p_actor_label: string
          p_actor_user_id: string
          p_document_hash: string
          p_document_kind?: string
          p_document_mime?: string
          p_document_storage_path?: string
          p_require_confirmations?: boolean
          p_split_sheet_id: string
        }
        Returns: Json
      }
      generate_short_code: { Args: Record<PropertyKey, never>; Returns: string }
      growth_opportunity_transition_allowed: {
        Args: { new_status: string; old_status: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_accordion_open: {
        Args: { link_id: string }
        Returns: undefined
      }
      increment_cta_click: { Args: { link_id: string }; Returns: undefined }
      increment_email_submit: { Args: { link_id: string }; Returns: undefined }
      increment_link_clicks: { Args: { link_id: string }; Returns: undefined }
      increment_video_play: { Args: { link_id: string }; Returns: undefined }
      rie_recompute_scores: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      rie_relationship_score: {
        Args: {
          p_audience: number
          p_confidence: number
          p_genre_match: number
          p_last_active: string
          p_placements: number
          p_replies: number
          p_retention: number
        }
        Returns: number
      }
      unsubscribe_by_token: {
        Args: { p_token: string }
        Returns: {
          already_unsubscribed: boolean
          email: string
        }[]
      }
      upsert_email_contacts: {
        Args: { p_rows: Json }
        Returns: {
          inserted_count: number
          skipped_count: number
          total: number
          updated_count: number
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "operator"
      outreach_eligibility:
        | "eligible"
        | "needs_song_intelligence"
        | "no_genre_lane"
        | "blocked"
      relationship_event_type:
        | "discovered"
        | "playlist_add"
        | "playlist_remove"
        | "pitch_sent"
        | "reply"
        | "placement"
        | "spin"
        | "follower_snapshot"
        | "mention"
      relationship_type:
        | "spotify_curator"
        | "apple_radio_station"
        | "radio_dj"
        | "college_radio"
        | "terrestrial_radio"
        | "internet_radio"
        | "blog"
        | "press"
        | "youtube"
        | "tiktok"
        | "instagram"
        | "twitch"
        | "podcast"
        | "other"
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
      app_role: ["admin", "operator"],
      outreach_eligibility: [
        "eligible",
        "needs_song_intelligence",
        "no_genre_lane",
        "blocked",
      ],
      relationship_event_type: [
        "discovered",
        "playlist_add",
        "playlist_remove",
        "pitch_sent",
        "reply",
        "placement",
        "spin",
        "follower_snapshot",
        "mention",
      ],
      relationship_type: [
        "spotify_curator",
        "apple_radio_station",
        "radio_dj",
        "college_radio",
        "terrestrial_radio",
        "internet_radio",
        "blog",
        "press",
        "youtube",
        "tiktok",
        "instagram",
        "twitch",
        "podcast",
        "other",
      ],
    },
  },
} as const
