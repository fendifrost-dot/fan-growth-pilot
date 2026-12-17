/**
 * Grok discovery intake on control-center-api.
 *
 * The caller authenticates as grok_playlist_control (GROK_PLAYLIST_CONTROL_SECRET).
 * Rows are recorded as grok_discovery. The handlers are the same ones the
 * playlist and sync MCP connectors call. Claude's connectors are not involved
 * and are not relabeled.
 *
 * Playlist inventory still passes catalog dedupe, the 90-day contact policy,
 * lane/DNA checks, blocked-operator and route checks, and the 50-item cap.
 * Sync writes still pass the song allowlist (Meditate unless Fendi changes it).
 * This actor cannot approve, send, or edit Song DNA.
 */
import type { SupabaseClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";
import type { Actor } from "./outreach-auth.ts";
import { grokDiscoveryActor, resolveOpsActor } from "./ops-actors.ts";
import {
  advancePlaylistBatches,
  createPlaylistDraftInventory,
  getBatchCandidates,
  getOwnPlaylistBatches,
  getPlaylistDiscoveryWork,
  submitPlaylistCandidates,
  validateToolArgs,
  type PlaylistDiscoveryTool,
} from "./playlist-discovery-mcp.ts";
import {
  createSyncOpportunity,
  draftSyncPitch,
  grokSyncWriteMissingTrack,
  readOwnSyncBatches,
  researchSyncTargets,
  verifySyncTargets,
} from "./sync-research.ts";

export type DiscoveryResult = { status: number; data: Record<string, unknown> };

export const GROK_DISCOVERY_ACTIONS = [
  "get_playlist_discovery_work",
  "submit_playlist_candidates",
  "create_playlist_draft_inventory",
  "get_own_playlist_batches",
  "get_batch_candidates",
  "advance_playlist_batches",
  "submit_sync_targets",
  "submit_sync_opportunities",
  "create_sync_drafts",
  "verify_sync_contacts",
  "get_own_sync_batches",
] as const;

export function isGrokDiscoveryAction(action: string): boolean {
  return (GROK_DISCOVERY_ACTIONS as readonly string[]).includes(action);
}

const PLAYLIST_TOOLS = new Set<string>([
  "get_playlist_discovery_work",
  "submit_playlist_candidates",
  "create_playlist_draft_inventory",
  "get_own_playlist_batches",
  "get_batch_candidates",
  "advance_playlist_batches",
]);

function toolArgs(body: Record<string, unknown>): Record<string, unknown> {
  const args = { ...body };
  delete args.action;
  return args;
}

export async function runGrokDiscoveryAction(
  action: string,
  body: Record<string, unknown>,
  sb: SupabaseClient,
  actor: Actor | null,
  req: Request | null,
): Promise<DiscoveryResult> {
  const caller = resolveOpsActor(actor, req);
  if (caller.kind !== "grok_playlist_control") {
    return {
      status: 403,
      data: {
        error: "grok discovery actions require the Grok playlist-control credential",
        code: "grok_credential_required",
      },
    };
  }
  if (!isGrokDiscoveryAction(action)) {
    return { status: 400, data: { error: `Unknown grok discovery action: ${action}` } };
  }

  const ops = grokDiscoveryActor();
  const args = toolArgs(body);

  if (PLAYLIST_TOOLS.has(action)) {
    const invalid = validateToolArgs(action as PlaylistDiscoveryTool, args);
    if (invalid) return invalid;
  }
  if (grokSyncWriteMissingTrack(action, args)) {
    return {
      status: 422,
      data: {
        error: "sync discovery requires a track_id so the song allowlist can run",
        code: "sync_track_required",
      },
    };
  }

  switch (action) {
    case "get_playlist_discovery_work":
      return getPlaylistDiscoveryWork(sb, ops, args);
    case "submit_playlist_candidates":
      return submitPlaylistCandidates(sb, ops, args);
    case "create_playlist_draft_inventory":
      return createPlaylistDraftInventory(sb, ops, args);
    case "get_own_playlist_batches":
      return getOwnPlaylistBatches(sb, ops, args);
    case "get_batch_candidates":
      return getBatchCandidates(sb, ops, args);
    case "advance_playlist_batches":
      return advancePlaylistBatches(sb, ops, args);
    case "submit_sync_targets":
      return researchSyncTargets(sb, args, ops);
    case "submit_sync_opportunities": {
      const items = Array.isArray(args.opportunities) ? args.opportunities : [];
      const rows: unknown[] = [];
      for (const item of items) {
        const res = await createSyncOpportunity(
          sb,
          typeof item === "object" && item ? (item as Record<string, unknown>) : {},
          ops,
        );
        if (res.status >= 400) return res;
        rows.push(res.data.row);
      }
      return { status: 200, data: { ok: true, created: rows.length, rows } };
    }
    case "create_sync_drafts": {
      const items = Array.isArray(args.drafts) ? args.drafts : [];
      const created: unknown[] = [];
      const blocked: unknown[] = [];
      for (const item of items) {
        const res = await draftSyncPitch(
          sb,
          typeof item === "object" && item ? (item as Record<string, unknown>) : {},
          ops,
        );
        if (res.status === 422) {
          blocked.push(res.data);
          continue;
        }
        if (res.status >= 400) return res;
        created.push(res.data.draft);
      }
      return {
        status: 200,
        data: {
          ok: true,
          drafts: created.length,
          blocked: blocked.length,
          rows: created,
          blocked_rows: blocked,
          sent: false,
          approved: false,
          discovered_by: ops.kind,
        },
      };
    }
    case "verify_sync_contacts":
      return verifySyncTargets(sb, args, ops);
    case "get_own_sync_batches":
      return readOwnSyncBatches(sb, args, ops);
    default:
      return { status: 400, data: { error: `Unknown grok discovery action: ${action}` } };
  }
}
