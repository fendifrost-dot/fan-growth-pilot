/**
 * Grok discovery intake. The static Grok secret may submit playlist candidates
 * and sync research, recorded as grok_discovery. Claude's connector identity
 * and Grok's review identity stay distinct. No production rows are written.
 */
import { assert, assertEquals } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { authorizeAction, ACTION_SPEC } from "./outreach-auth.ts";
import {
  attributionFrom,
  can,
  grokDiscoveryActor,
  resolveOpsActor,
} from "./ops-actors.ts";
import { authorizeHandoffState } from "./handoff-queues.ts";
import {
  advancePlaylistBatches,
  buildDiscoveryPlaylistTargetInsert,
  getOwnPlaylistBatches,
  playlistDiscoveryActor,
  runPlaylistDiscoveryTool,
  validateToolArgs,
} from "./playlist-discovery-mcp.ts";
import {
  GROK_DISCOVERY_ACTIONS,
  isGrokDiscoveryAction,
  runGrokDiscoveryAction,
} from "./grok-discovery.ts";
import { createSyncTarget, runSyncResearchAction } from "./sync-research.ts";

const GROK = "grok-control-secret";

function req(headers: Record<string, string> = {}): Request {
  return new Request("https://example.test/control-center-api", {
    method: "POST",
    headers,
  });
}

function withEnv(vars: Record<string, string>, fn: () => Promise<void>): Promise<void> {
  const prev: Record<string, string | undefined> = {};
  for (const [k, v] of Object.entries(vars)) {
    prev[k] = Deno.env.get(k);
    Deno.env.set(k, v);
  }
  return fn().finally(() => {
    for (const [k, v] of Object.entries(prev)) {
      if (v == null) Deno.env.delete(k);
      else Deno.env.set(k, v);
    }
  });
}

function candidate(i: number): Record<string, unknown> {
  return {
    playlist_id: `fixtureplaylist${String(i).padStart(4, "0")}xxxx`,
    playlist_name: `Fixture Playlist ${i}`,
    lane: "house_general",
    source_evidence: "Read from a fixture page. Not a live curator.",
    submission_channel: "email",
    curator_email: `curator${i}@example.test`,
    submission_terms: "unknown",
  };
}

Deno.test("grok_discovery is not a credential and cannot approve or send", () => {
  const ops = grokDiscoveryActor();
  assertEquals(ops.kind, "grok_discovery");
  assertEquals(attributionFrom(ops).actor_kind, "grok_discovery");
  assertEquals(can(ops, "submit_playlist_candidates"), true);
  assertEquals(can(ops, "generate_playlist_drafts"), true);
  assertEquals(can(ops, "create_sync_target"), true);
  assertEquals(can(ops, "advance_sync_batch"), true);
  assertEquals(can(ops, "approve_playlist_drafts"), false);
  assertEquals(can(ops, "send_playlist_pitches"), false);
  assertEquals(can(ops, "approve_sync_outreach"), false);
  assertEquals(can(ops, "approve_sync_eligibility"), false);
  assertEquals(can(ops, "draft_song_dna"), false);
  assertEquals(can(ops, "set_sync_operating_scope"), false);
  assertEquals(can(ops, "run_daily_station"), false);
  assertEquals(can(ops, "run_grok_discovery"), false);
  assertEquals(authorizeHandoffState(ops, "AWAITING_GROK_REVIEW"), null);
  assert(
    authorizeHandoffState(ops, "APPROVED_FOR_SEND") != null,
    "discovery identity cannot approve a batch",
  );
  assertEquals(
    resolveOpsActor({ kind: "grok_discovery" }, null).kind,
    "grok_discovery",
  );
});

Deno.test("a live Grok request cannot select the grok_discovery identity", async () => {
  await withEnv({ GROK_PLAYLIST_CONTROL_SECRET: GROK }, async () => {
    const live = resolveOpsActor(
      { kind: "grok_discovery" },
      req({ "x-grok-playlist-control-secret": GROK }),
    );
    assertEquals(live.kind, "grok_playlist_control");
  });
});

Deno.test("control-center discovery actions are gated to the Grok secret", async () => {
  await withEnv({
    GROK_PLAYLIST_CONTROL_SECRET: GROK,
    CLAUDE_PLAYLIST_DISCOVERY_SECRET: "pd-secret",
    CLAUDE_AGENT_SECRET: "claude-secret",
  }, async () => {
    const sb = { auth: { getUser: async () => ({ data: { user: null }, error: null }) } };
    for (const action of GROK_DISCOVERY_ACTIONS) {
      assertEquals(isGrokDiscoveryAction(action), true);
      assertEquals(ACTION_SPEC[action]?.capability, "run_grok_discovery");
      const grok = await authorizeAction(
        action,
        req({ "x-grok-playlist-control-secret": GROK }),
        sb as never,
      );
      assertEquals(grok.ok, true, action);
      const claude = await authorizeAction(
        action,
        req({ "x-claude-playlist-discovery-secret": "pd-secret" }),
        sb as never,
      );
      assertEquals(claude.ok, false, action);
    }
    const anon = await authorizeAction(
      "submit_playlist_candidates",
      req(),
      sb as never,
    );
    assertEquals(anon.ok, false);
    const existingSyncWrite = await authorizeAction(
      "create_sync_target",
      req({ "x-grok-playlist-control-secret": GROK }),
      sb as never,
    );
    assertEquals(existingSyncWrite.ok, true);
    assertEquals(
      can(resolveOpsActor({ kind: "grok_playlist_control" }, null), "create_sync_target"),
      false,
    );
    const claudeSync = await authorizeAction(
      "create_sync_target",
      req({ "x-claude-agent-secret": "claude-secret" }),
      sb as never,
    );
    assertEquals(claudeSync.ok, true);
  });
});

Deno.test("playlist submit keeps the 50 cap, refuses caller attribution, and stays off Claude's tool", async () => {
  const fifty = Array.from({ length: 50 }, (_, i) => candidate(i));
  assertEquals(
    validateToolArgs("submit_playlist_candidates", {
      track_id: "track-1",
      candidates: fifty,
    }),
    null,
  );
  const tooMany = await runGrokDiscoveryAction(
    "submit_playlist_candidates",
    { action: "submit_playlist_candidates", track_id: "track-1", candidates: [...fifty, candidate(50)] },
    {} as never,
    { kind: "grok_playlist_control" },
    null,
  );
  assertEquals(tooMany.status, 400);
  assertEquals(tooMany.data.code, "invalid_args");

  const spoofed = await runGrokDiscoveryAction(
    "submit_playlist_candidates",
    {
      track_id: "track-1",
      discovered_by: "claude_playlist_discovery",
      candidates: [candidate(1)],
    },
    {} as never,
    { kind: "grok_playlist_control" },
    null,
  );
  assertEquals(spoofed.status, 400);
  assertEquals(spoofed.data.code, "invalid_args");

  const claudeCaller = await runGrokDiscoveryAction(
    "submit_playlist_candidates",
    { track_id: "track-1", candidates: [candidate(1)] },
    {} as never,
    { kind: "claude_playlist_discovery" },
    null,
  );
  assertEquals(claudeCaller.status, 403);
  assertEquals(claudeCaller.data.code, "grok_credential_required");

  const mcp = await runPlaylistDiscoveryTool(
    "submit_playlist_candidates",
    { track_id: "track-1", candidates: [candidate(1)] },
    {} as never,
    grokDiscoveryActor(),
  );
  assertEquals(mcp.status, 403);
  assertEquals(playlistDiscoveryActor().kind, "claude_playlist_discovery");
});

Deno.test("playlist target insert records grok_discovery and not Claude", () => {
  const row = buildDiscoveryPlaylistTargetInsert({
    playlistId: "fixtureplaylist0001xxxx",
    playlistName: "Fixture Playlist",
    lane: "house_general",
    pathVerified: false,
    verificationStatus: "unverified",
    pathReason: null,
    channel: "email",
    curatorEmail: "curator@example.test",
    formUrl: null,
    igAccount: null,
    evidence: "Fixture evidence only.",
    discoveredBy: "grok_discovery",
    discoveredByLabel: "grok_discovery",
    trackName: "Fixture Track",
    songDnaVersionId: null,
    playlistUrl: null,
  });
  assertEquals(row.discovered_by, "grok_discovery");
  assertEquals(row.discovered_by_label, "grok_discovery");
  assertEquals((row.research_context as { source: string }).source, "grok_discovery");
});

Deno.test("own playlist batches and advance stay inside the calling discovery identity", async () => {
  const filters: string[] = [];
  const listSb = {
    from() {
      const q: Record<string, unknown> = {};
      const chain = () => q;
      q.select = chain;
      q.eq = (_col: string, val: string) => {
        filters.push(val);
        return q;
      };
      q.order = chain;
      q.limit = chain;
      q.then = (resolve: (v: unknown) => unknown) =>
        Promise.resolve({ data: [], error: null }).then(resolve);
      return q;
    },
  };
  const listed = await getOwnPlaylistBatches(listSb as never, grokDiscoveryActor(), {});
  assertEquals(listed.status, 200);
  assertEquals(listed.data.scoped_to, "grok_discovery");
  assertEquals(filters, ["grok_discovery"]);

  const foreign = await advancePlaylistBatches(
    {
      from() {
        return {
          select() {
            return {
              in: async () => ({
                data: [{
                  id: "batch-claude",
                  batch_kind: "playlist",
                  queue_state: "CLAUDE_BATCH_READY",
                  discovered_by: "claude_playlist_discovery",
                }],
                error: null,
              }),
            };
          },
        };
      },
    } as never,
    grokDiscoveryActor(),
    { batch_ids: ["batch-claude"] },
  );
  assertEquals(foreign.status, 422);
  const failed = foreign.data.failed as { code: string }[];
  assertEquals(failed[0].code, "batch_not_found");
  assertEquals((foreign.data.advanced as unknown[]).length, 0);
});

Deno.test("sync writes from the Grok secret are grok_discovery and require an allowlisted track", async () => {
  const missing = await runSyncResearchAction(
    "create_sync_target",
    {
      role_category: "music_supervisor",
      company_name: "Fixture House",
      official_url: "https://example.test/sync",
    },
    {} as never,
    { kind: "grok_playlist_control" },
    null,
  );
  assertEquals(missing.status, 422);
  assertEquals(missing.data.code, "sync_track_required");

  const direct = await createSyncTarget(
    {} as never,
    { role_category: "music_supervisor", company_name: "Fixture House" },
    { kind: "grok_playlist_control", userId: null, label: "grok_playlist_control" },
  );
  assertEquals(direct.status, 403);
  assertEquals(direct.data.code, "discovery_identity_required");

  const inserted: Record<string, unknown>[] = [];
  const sb = {
    from(table: string) {
      const q: Record<string, unknown> = {};
      q.select = () => q;
      q.eq = () => q;
      q.maybeSingle = async () => ({ data: null, error: null });
      q.insert = (row: Record<string, unknown>) => {
        inserted.push({ table, ...row });
        return {
          select() {
            return { single: async () => ({ data: { id: "row-1", ...row }, error: null }) };
          },
        };
      };
      return q;
    },
  };
  const stamped = await createSyncTarget(sb as never, {
    role_category: "music_supervisor",
    company_name: "Fixture House",
    official_url: "https://example.test/sync",
    source_evidence: "Fixture page names a contact form.",
    discovered_by: "claude_sync_discovery",
  }, grokDiscoveryActor());
  assertEquals(stamped.status, 200);
  assertEquals(inserted[0].discovered_by, "grok_discovery");
  assertEquals(inserted[0].discovered_by_label, "grok_discovery");
  assertEquals(stamped.data.row && (stamped.data.row as { discovered_by: string }).discovered_by, "grok_discovery");

  const alias = await runGrokDiscoveryAction(
    "submit_sync_targets",
    { targets: [{ role_category: "music_supervisor", company_name: "Fixture House" }] },
    {} as never,
    { kind: "grok_playlist_control" },
    null,
  );
  assertEquals(alias.status, 422);
  assertEquals(alias.data.code, "sync_track_required");

  const gateSb = {
    from(table: string) {
      const q: Record<string, unknown> = {};
      q.select = () => q;
      q.eq = () => q;
      q.maybeSingle = async () => {
        if (table === "tracks") {
          return { data: { id: "t-other", name: "Other Song" }, error: null };
        }
        return { data: null, error: null };
      };
      return q;
    },
  };
  const offList = await runSyncResearchAction(
    "create_sync_target",
    {
      role_category: "music_supervisor",
      company_name: "Fixture House",
      official_url: "https://example.test/sync",
      associated_track_id: "t-other",
    },
    gateSb as never,
    { kind: "grok_playlist_control" },
    null,
  );
  assertEquals(offList.status, 422);
  assertEquals(offList.data.code, "sync_song_not_allowlisted");
});
