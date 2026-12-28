/**
 * AGH authenticated sync operating stack — authorization, eligibility,
 * config-driven Meditate-only selection, opportunity typing, and denial matrix.
 */
import {
  assert,
  assertEquals,
  assertFalse,
  assertStringIncludes,
} from "https://deno.land/std@0.224.0/assert/mod.ts";
import {
  can,
  resolveOpsActor,
  stripSpoofedAttribution,
  attributionFrom,
} from "./ops-actors.ts";
import { ACTION_SPEC, authorizeAction, requiredCapabilityForAction } from "./outreach-auth.ts";
import { authorizeStationOperator } from "./chicago-time.ts";
import { evaluateSyncEligibility } from "./sync-eligibility.ts";
import {
  parseSyncResearchConfig,
  isActiveResearchTrack,
  activeResearchTrackIds,
  inDiscoveryScope,
  isInOperatingScope,
  rejectCallerSyncIdentity,
  SYNC_RESEARCH_SETTING_KEY,
} from "./sync-research-config.ts";
import {
  SYNC_RESEARCH_ACTIONS,
  isOpportunityType,
  opportunityDedupeKey,
  syncTargetDedupeKey,
  createSyncTarget,
  createSyncOpportunity,
  draftSyncPitch,
  getSyncDiscoveryWork,
  setSyncOperatingScope,
} from "./sync-research.ts";
import { SYNC_CONTROL_ACTIONS, approveSyncOutreach, isSyncControlAction, submitSyncOutreach, recordManualSyncOutreachSubmission, runSyncControlAction } from "./sync-control.ts";
import { upsertOpsSetting, FENDI_LOCKED_OPS_SETTING_KEYS } from "./daily-ops.ts";
import {
  SYNC_GATE_ACTIONS,
  isSyncGateAction,
  parseSampleDeclarationInput,
  parseSyncEligibilityDecision,
  dnaConflictsWithComputedEligibility,
} from "./sync-gate.ts";
import {
  SYNC_DISCOVERY_TOOLS,
  syncDiscoveryActor,
  isSyncDiscoveryTool,
} from "./sync-discovery-mcp.ts";
import { PLAYLIST_DISCOVERY_TOOLS } from "./playlist-discovery-mcp.ts";
import {
  PLAYLIST_DISCOVERY_SCOPE,
  SYNC_DISCOVERY_SCOPE,
  actorForScope,
  isAllowedMcpScope,
} from "./mcp-oauth.ts";

const MEDITATE_ID = "506ad12f-9e2e-450c-b2e9-f3d10670c015";
const DFM_ID = "5d09da7e-98cf-4276-8dca-861d1fbbfa98";
const PRADA_ID = "dc36a2c5-f07e-40da-a1b4-0c46c67fadd8";

function req(headers: Record<string, string> = {}): Request {
  return new Request("https://example.test/", { method: "POST", headers });
}

function withEnv(vars: Record<string, string>, fn: () => void | Promise<void>) {
  const prev: Record<string, string | undefined> = {};
  for (const [k, v] of Object.entries(vars)) {
    prev[k] = Deno.env.get(k);
    Deno.env.set(k, v);
  }
  const finish = () => {
    for (const [k, v] of Object.entries(prev)) {
      if (v == null) Deno.env.delete(k);
      else Deno.env.set(k, v);
    }
  };
  const result = fn();
  if (result && typeof (result as Promise<void>).then === "function") {
    return (result as Promise<void>).finally(finish);
  }
  finish();
}

/** Minimal in-memory stub covering sync research tables + ops_settings + tracks. */
function mockSb(store: {
  settings?: Record<string, unknown>;
  tracks?: Record<string, unknown>[];
  targets?: Record<string, unknown>[];
  opportunities?: Record<string, unknown>[];
  drafts?: Record<string, unknown>[];
  dna?: Record<string, unknown>[];
  licenses?: Record<string, unknown>[];
  batches?: Record<string, unknown>[];
  records?: Record<string, unknown>[];
  sheets?: Record<string, unknown>[];
  licensingPitches?: Record<string, unknown>[];
  supervisors?: Record<string, unknown>[];
}) {
  const state = {
    settings: store.settings ?? {},
    tracks: store.tracks ?? [],
    targets: store.targets ?? [],
    opportunities: store.opportunities ?? [],
    drafts: store.drafts ?? [],
    dna: store.dna ?? [],
    licenses: store.licenses ?? [],
    batches: store.batches ?? [],
    records: store.records ?? [],
    sheets: store.sheets ?? [],
    licensingPitches: store.licensingPitches ?? [],
    supervisors: store.supervisors ?? [],
  };

  function table(name: string) {
    const rows = (): Record<string, unknown>[] => {
      switch (name) {
        case "ops_settings":
          return Object.entries(state.settings).map(([k, v]) => ({
            setting_key: k,
            setting_value: v,
          }));
        case "tracks":
          return state.tracks;
        case "sync_research_targets":
          return state.targets;
        case "sync_research_opportunities":
          return state.opportunities;
        case "sync_research_pitch_drafts":
          return state.drafts;
        case "song_dna_versions":
          return state.dna;
        case "private_license_evidence":
          return state.licenses;
        case "agh_handoff_batches":
          return state.batches;
        case "agh_handoff_records":
          return state.records;
        case "split_sheets":
          return state.sheets;
        case "licensing_pitch_log":
          return state.licensingPitches;
        case "music_supervisors":
          return state.supervisors;
        default:
          return [];
      }
    };

    const filters: { col: string; op: string; val: unknown }[] = [];
    let limitN = 200;
    let orderAsc = false;

    const api: Record<string, unknown> = {
      select(_cols?: string) {
        return api;
      },
      eq(col: string, val: unknown) {
        filters.push({ col, op: "eq", val });
        return api;
      },
      in(col: string, vals: unknown[]) {
        filters.push({ col, op: "in", val: vals });
        return api;
      },
      not(col: string, op: string, val: unknown) {
        filters.push({ col, op: `not_${op}`, val });
        return api;
      },
      order(_c: string, opts?: { ascending?: boolean }) {
        orderAsc = Boolean(opts?.ascending);
        return api;
      },
      limit(n: number) {
        limitN = n;
        return api;
      },
      maybeSingle: async () => {
        const matched = apply(rows(), filters).slice(0, 1);
        return { data: matched[0] ?? null, error: null };
      },
      single: async () => {
        const matched = apply(rows(), filters).slice(0, 1);
        if (!matched[0]) return { data: null, error: { message: "not found" } };
        return { data: matched[0], error: null };
      },
      then: undefined as unknown,
      insert(row: Record<string, unknown> | Record<string, unknown>[]) {
        const list = Array.isArray(row) ? row : [row];
        const inserted = list.map((r) => ({
          id: r.id ?? crypto.randomUUID(),
          created_at: new Date().toISOString(),
          ...r,
        }));
        if (name === "sync_research_targets") state.targets.push(...inserted);
        if (name === "sync_research_opportunities") state.opportunities.push(...inserted);
        if (name === "sync_research_pitch_drafts") state.drafts.push(...inserted);
        if (name === "agh_handoff_batches") state.batches.push(...inserted);
        if (name === "agh_handoff_records") state.records.push(...inserted);
        if (name === "licensing_pitch_log") state.licensingPitches.push(...inserted);
        if (name === "music_supervisors") state.supervisors.push(...inserted);
        return {
          select: () => ({
            single: async () => ({ data: inserted[0], error: null }),
            maybeSingle: async () => ({ data: inserted[0], error: null }),
          }),
          then: async (resolve: (v: unknown) => void) =>
            resolve({ data: inserted, error: null }),
        };
      },
      upsert(row: Record<string, unknown>) {
        if (name === "ops_settings") {
          state.settings[String(row.setting_key)] = row.setting_value;
        }
        const result = { data: row, error: null };
        return {
          select: () => ({
            single: async () => result,
            maybeSingle: async () => result,
          }),
          then: (
            resolve: (v: typeof result) => void,
            reject?: (e: unknown) => void,
          ) => Promise.resolve(result).then(resolve, reject),
        };
      },
      update(patch: Record<string, unknown>) {
        return {
          eq(col: string, val: unknown) {
            const matched = apply(rows(), [...filters, { col, op: "eq", val }]);
            for (const m of matched) Object.assign(m, patch);
            return {
              select: () => ({
                single: async () => ({ data: matched[0] ?? null, error: matched[0] ? null : { message: "missing" } }),
                maybeSingle: async () => ({ data: matched[0] ?? null, error: null }),
              }),
              in() {
                return {
                  then: async (resolve: (v: unknown) => void) => resolve({ data: matched, error: null }),
                };
              },
              then: async (resolve: (v: unknown) => void) =>
                resolve({ data: matched, error: null }),
            };
          },
          in(col: string, vals: unknown[]) {
            const matched = apply(rows(), [...filters, { col, op: "in", val: vals }]);
            for (const m of matched) Object.assign(m, patch);
            return {
              then: async (resolve: (v: unknown) => void) =>
                resolve({ data: matched, error: null }),
            };
          },
        };
      },
    };

    // Make thenable for `const { data } = await q`
    (api as { then: unknown }).then = (
      resolve: (v: { data: unknown; error: null }) => void,
    ) => {
      const matched = apply(rows(), filters).slice(0, limitN);
      if (!orderAsc) matched.reverse();
      resolve({ data: matched, error: null });
    };

    return api;
  }

  function apply(
    list: Record<string, unknown>[],
    filters: { col: string; op: string; val: unknown }[],
  ) {
    return list.filter((row) =>
      filters.every((f) => {
        if (f.op === "eq") return row[f.col] === f.val;
        if (f.op === "in") return (f.val as unknown[]).includes(row[f.col]);
        if (f.op === "not_is") return row[f.col] != null;
        return true;
      })
    );
  }

  return {
    from: (name: string) => table(name),
    _state: state,
  } as unknown as {
    from: (n: string) => unknown;
    _state: typeof state;
  };
}

const defaultConfig = {
  version: 1,
  default_status: "inactive",
  tracks: {
    [MEDITATE_ID]: { status: "active_research", label: "Meditate" },
    [DFM_ID]: { status: "inactive", label: "Designed For Me (Control)" },
    [PRADA_ID]: {
      status: "blocked",
      label: "Neva Too Much Prada",
      notes: "Blocked until verified private-license evidence and Fendi approval",
    },
  },
};

Deno.test("config: Meditate-only active_research from ops_settings — no title hardcode", () => {
  const cfg = parseSyncResearchConfig(defaultConfig);
  assertEquals(isActiveResearchTrack(cfg, MEDITATE_ID), true);
  assertEquals(isActiveResearchTrack(cfg, DFM_ID), false);
  assertEquals(isActiveResearchTrack(cfg, PRADA_ID), false);
  assertEquals(activeResearchTrackIds(cfg), [MEDITATE_ID]);
  assertEquals(SYNC_RESEARCH_SETTING_KEY, "sync_research_config");
  // Changing configured track is data-only
  const swapped = parseSyncResearchConfig({
    ...defaultConfig,
    tracks: {
      [DFM_ID]: { status: "active_research" },
      [MEDITATE_ID]: { status: "inactive" },
    },
  });
  assertEquals(activeResearchTrackIds(swapped), [DFM_ID]);
});

Deno.test("eligibility: blocked without Fendi approvals / readiness; no caller has_sample trust", () => {
  const blocked = evaluateSyncEligibility({
    track: {
      id: MEDITATE_ID,
      approved_song_dna_version_id: "dna-1",
      has_sample: "no",
      assets_ready: false,
      splits_ready: false,
      publishing_ready: false,
      unresolved_rights_exception: false,
    },
    dna: {
      id: "dna-1",
      approval_state: "approved",
      sample_declaration: "no",
      sync_recommendation: "candidate",
      payload: {},
    },
    privateLicenseVerified: false,
  });
  assertEquals(blocked.eligible, false);
  assert(blocked.blockers.includes("fendi_sample_declaration_approval"));
  assert(blocked.blockers.includes("fendi_sync_approval"));
  assert(blocked.blockers.includes("required_splits"));
  assert(blocked.blockers.includes("publishing_readiness"));
  assert(blocked.blockers.includes("asset_readiness"));

  const missingApprover = evaluateSyncEligibility({
    track: {
      id: MEDITATE_ID,
      approved_song_dna_version_id: "dna-1",
      has_sample: "no",
      assets_ready: true,
      splits_ready: true,
      splits_ready_source: "authoritative_final",
      publishing_ready: true,
      unresolved_rights_exception: false,
      sample_declaration_approved_at: "2026-09-12T17:38:55Z",
      sample_declaration_approved_by: null,
      sync_approved_at: "2026-09-12T17:38:55Z",
      sync_approved_by: null,
    },
    dna: {
      id: "dna-1",
      approval_state: "approved",
      sample_declaration: "no",
      sync_recommendation: "approved",
      payload: {},
    },
    privateLicenseVerified: false,
  });
  assertEquals(missingApprover.eligible, false);
  assert(missingApprover.blockers.includes("fendi_sample_declaration_approval"));
  assert(missingApprover.blockers.includes("fendi_sync_approval"));

  const ready = evaluateSyncEligibility({
    track: {
      id: MEDITATE_ID,
      approved_song_dna_version_id: "dna-1",
      has_sample: "no",
      assets_ready: true,
      splits_ready: true,
      splits_ready_source: "authoritative_final",
      publishing_ready: true,
      unresolved_rights_exception: false,
      sample_declaration_approved_at: "2026-09-01T00:00:00Z",
      sample_declaration_approved_by: "fendi",
      sync_approved_at: "2026-09-01T00:00:00Z",
      sync_approved_by: "fendi",
    },
    dna: {
      id: "dna-1",
      approval_state: "approved",
      sample_declaration: "no",
      sync_recommendation: "approved",
      payload: {},
    },
    privateLicenseVerified: false,
  });
  assertEquals(ready.eligible, true);
  assertEquals(ready.blockers, []);

  const legacy = evaluateSyncEligibility({
    track: {
      id: MEDITATE_ID,
      approved_song_dna_version_id: "dna-1",
      has_sample: "no",
      assets_ready: true,
      splits_ready: true,
      splits_ready_source: "unverified_legacy",
      publishing_ready: true,
      unresolved_rights_exception: false,
      sample_declaration_approved_at: "2026-09-01T00:00:00Z",
      sample_declaration_approved_by: "fendi",
      sync_approved_at: "2026-09-01T00:00:00Z",
      sync_approved_by: "fendi",
    },
    dna: {
      id: "dna-1",
      approval_state: "approved",
      sample_declaration: "no",
      sync_recommendation: "approved",
      payload: {},
    },
    privateLicenseVerified: false,
  });
  assertEquals(legacy.eligible, false);
  assert(legacy.blockers.includes("required_splits"));
});

Deno.test("opportunity types: active_brief vs agency_introduction remain distinct", () => {
  assertEquals(isOpportunityType("active_brief"), true);
  assertEquals(isOpportunityType("agency_introduction"), true);
  assertEquals(isOpportunityType("undated_directory"), false);
  const a = opportunityDedupeKey({
    opportunity_type: "active_brief",
    project_brief: "Netflix trailer cue",
    source_url: "https://example.com/brief",
    deadline: "2026-10-01",
  });
  const b = opportunityDedupeKey({
    opportunity_type: "agency_introduction",
    project_brief: "Netflix trailer cue",
    source_url: "https://example.com/brief",
  });
  assert(a !== b, "typed dedupe keys must differ");
});

Deno.test("claude_sync_discovery can research but cannot approve/send/eligibility", () => {
  withEnv({ CLAUDE_SYNC_DISCOVERY_SECRET: "sync-secret" }, () => {
    const actor = resolveOpsActor(null, req({ "x-claude-sync-discovery-secret": "sync-secret" }));
    assertEquals(actor.kind, "claude_sync_discovery");
    assertEquals(can(actor, "research_sync_targets"), true);
    assertEquals(can(actor, "create_sync_opportunity"), true);
    assertEquals(can(actor, "draft_sync_pitch"), true);
    assertEquals(can(actor, "read_sync_discovery_work"), true);
    assertEquals(can(actor, "advance_sync_batch"), true);
    assertEquals(can(actor, "approve_sync_outreach"), false);
    assertEquals(can(actor, "submit_sync_outreach"), false);
    assertEquals(can(actor, "approve_sync_eligibility"), false);
    assertEquals(can(actor, "approve_song_dna"), false);
    assertEquals(can(actor, "approve_sample_declaration"), false);
    assertEquals(can(actor, "send_playlist_pitches"), false);
    assertEquals(can(actor, "read_playlist_discovery_work"), false);
  });
});

Deno.test("Grok can review/submit sync outreach but cannot set Fendi-only fields", () => {
  withEnv({ GROK_PLAYLIST_CONTROL_SECRET: "grok-secret" }, () => {
    const actor = resolveOpsActor(null, req({ "x-grok-playlist-control-secret": "grok-secret" }));
    assertEquals(can(actor, "review_sync_outreach"), true);
    assertEquals(can(actor, "approve_sync_outreach"), true);
    assertEquals(can(actor, "submit_sync_outreach"), true);
    assertEquals(can(actor, "track_sync_responses"), true);
    assertEquals(can(actor, "escalate_sync_to_fendi"), true);
    assertEquals(can(actor, "approve_sync_eligibility"), false);
    assertEquals(can(actor, "approve_sample_declaration"), false);
    assertEquals(can(actor, "approve_song_dna"), false);
    assertEquals(can(actor, "draft_song_dna"), true);
    assertEquals(can(actor, "submit_song_dna_for_review"), true);
    assertEquals(can(actor, "alter_approved_song_dna"), false);
    assertEquals(can(actor, "update_sync_gate_ops_flags"), true);
    assertEquals(can(actor, "authorize_monetary_decisions"), false);
  });
});

Deno.test("Fendi-only sync eligibility cannot be spoofed via attribution or headers", () => {
  withEnv({
    ARTIST_USER_ID: "fendi-exact-id",
    CLAUDE_SYNC_DISCOVERY_SECRET: "sync-secret",
    GROK_PLAYLIST_CONTROL_SECRET: "grok-secret",
  }, () => {
    const claude = resolveOpsActor(null, req({
      "x-claude-sync-discovery-secret": "sync-secret",
      "x-agh-agent": "fendi",
    }));
    assertEquals(claude.kind, "claude_sync_discovery");
    assertEquals(can(claude, "approve_sync_eligibility"), false);

    const cleaned = stripSpoofedAttribution({
      track_id: MEDITATE_ID,
      approved_by: "fendi",
      sync_eligible: true,
      discovered_by: "attacker",
    });
    assertEquals(cleaned.approved_by, undefined);
    assertEquals(cleaned.discovered_by, undefined);
    assertEquals(rejectCallerSyncIdentity({ sync_eligible: true }), "caller-supplied sync_eligible is rejected");
    assertEquals(rejectCallerSyncIdentity({ has_sample: "no" }), "caller-supplied has_sample is rejected");

    const fendi = resolveOpsActor(
      { kind: "user", userId: "fendi-exact-id", isAdmin: true },
      null,
    );
    assertEquals(fendi.kind, "fendi");
    assertEquals(can(fendi, "approve_sync_eligibility"), true);
    assertEquals(can(fendi, "approve_sample_declaration"), true);
  });
});

Deno.test("ACTION_SPEC covers sync research, control, and gate actions", () => {
  for (const action of [
    ...SYNC_RESEARCH_ACTIONS,
    ...SYNC_CONTROL_ACTIONS,
    ...SYNC_GATE_ACTIONS,
  ]) {
    const spec = ACTION_SPEC[action];
    assert(spec, `missing ACTION_SPEC for ${action}`);
    if (spec.cls === "capability") {
      assert(requiredCapabilityForAction(action), `missing capability for ${action}`);
    }
  }
  assertEquals(ACTION_SPEC.get_sync_eligibility.cls, "authenticated-read");
  assertEquals(isSyncControlAction("approve_sync_outreach"), true);
  assertEquals(isSyncControlAction("submit_sync_outreach"), true);
  assertEquals(isSyncControlAction("execute_sync_pitch"), false);
  assertEquals(isSyncGateAction("approve_sync_eligibility"), true);
});

Deno.test("playlist discovery tools uninterrupted; sync MCP tools are separate", () => {
  assert(PLAYLIST_DISCOVERY_TOOLS.includes("get_playlist_discovery_work"));
  assert(SYNC_DISCOVERY_TOOLS.includes("get_sync_discovery_work"));
  assertEquals(isSyncDiscoveryTool("get_playlist_discovery_work"), false);
  assertEquals(actorForScope(PLAYLIST_DISCOVERY_SCOPE), "claude_playlist_discovery");
  assertEquals(actorForScope(SYNC_DISCOVERY_SCOPE), "claude_sync_discovery");
  assertEquals(isAllowedMcpScope("sync_discovery"), true);
  const pd = syncDiscoveryActor();
  assertEquals(pd.kind, "claude_sync_discovery");
  assertEquals(can(pd, "send_playlist_pitches"), false);
});

Deno.test("noon sync station: claude_sync_discovery may complete; playlist-discovery may not", () => {
  assertEquals(
    authorizeStationOperator("sync_batch_ready", "claude_sync_discovery", "complete"),
    null,
  );
  assert(
    authorizeStationOperator("sync_batch_ready", "claude_playlist_discovery", "complete") != null,
  );
  assertEquals(
    authorizeStationOperator("playlist_discovery_begin", "claude_playlist_discovery", "complete"),
    null,
  );
  assert(
    authorizeStationOperator("playlist_discovery_begin", "claude_sync_discovery", "complete") !=
      null,
  );
  assertEquals(
    authorizeStationOperator("grok_sync_review", "grok_playlist_control", "complete"),
    null,
  );
  assert(
    authorizeStationOperator("grok_sync_send", "claude_sync_discovery", "complete") != null,
  );
});

Deno.test("DB-backed: Claude can persist targets while eligibility is blocked", async () => {
  const sb = mockSb({
    settings: { sync_research_config: defaultConfig },
    tracks: [
      {
        id: MEDITATE_ID,
        name: "Meditate",
        approved_song_dna_version_id: "dna-1",
        sync_eligible: false,
        has_sample: "no",
        assets_ready: false,
        splits_ready: false,
        publishing_ready: false,
      },
    ],
    dna: [
      {
        id: "dna-1",
        approval_state: "approved",
        sample_declaration: "no",
        sync_recommendation: "blocked",
        primary_genre: "hip_hop_rap",
        approved_lanes: ["rap"],
        excluded_lanes: ["house"],
        mood_tags: ["night"],
        context_tags: [],
        short_pitch: "late-night rap",
        payload: {},
      },
    ],
  });
  const ops = {
    kind: "claude_sync_discovery" as const,
    userId: null,
    label: "claude_sync_discovery",
  };

  const work = await getSyncDiscoveryWork(sb as never, ops);
  assertEquals(work.status, 200);
  assertEquals((work.data.active_research_track_ids as string[])[0], MEDITATE_ID);
  assertEquals((work.data.tracks as { may_draft_outreach: boolean }[])[0].may_draft_outreach, false);

  const target = await createSyncTarget(
    sb as never,
    {
      person_name: "Alex Supervisor",
      company_name: "Sync House",
      role_category: "music_supervisor",
      official_url: "https://example.com/alex",
      verified_contact_path: "alex@example.com",
      source_evidence: "company contact page 2026-09-11",
      associated_track_id: MEDITATE_ID,
      discovered_by: "spoof-should-strip",
    },
    ops,
  );
  assertEquals(target.status, 200);
  assertEquals(target.data.created, true);
  const row = target.data.row as { discovered_by: string; dedupe_key: string };
  assertEquals(row.discovered_by, "claude_sync_discovery");

  // Idempotent duplicate
  const again = await createSyncTarget(
    sb as never,
    {
      person_name: "Alex Supervisor",
      company_name: "Sync House",
      role_category: "music_supervisor",
      official_url: "https://example.com/alex",
      verified_contact_path: "alex@example.com",
      associated_track_id: MEDITATE_ID,
    },
    ops,
  );
  assertEquals(again.data.collapsed, true);

  // Agency introduction OK without deadline
  const intro = await createSyncOpportunity(
    sb as never,
    {
      opportunity_type: "agency_introduction",
      project_brief: "Open to hip-hop placements",
      source_url: "https://example.com/policy",
      source_evidence: "submission policy page",
      associated_track_id: MEDITATE_ID,
    },
    ops,
  );
  assertEquals(intro.status, 200);

  // Undated cannot be active_brief
  const badBrief = await createSyncOpportunity(
    sb as never,
    {
      opportunity_type: "active_brief",
      project_brief: "Trailer cue — undated",
      source_url: "https://example.com/x",
      source_evidence: "listing",
      associated_track_id: MEDITATE_ID,
    },
    ops,
  );
  assertEquals(badBrief.status, 422);
  assertEquals(badBrief.data.code, "active_brief_requires_deadline");

  // Draft fails closed while ineligible
  const draft = await draftSyncPitch(
    sb as never,
    {
      opportunity_id: (intro.data.row as { id: string }).id,
      track_id: MEDITATE_ID,
      body: "Pitch body for Meditate sync.",
      sync_eligible: true, // rejected
    },
    ops,
  );
  assertEquals(draft.status, 400);
  assertStringIncludes(String(draft.data.error), "sync_eligible");

  const draft2 = await draftSyncPitch(
    sb as never,
    {
      opportunity_id: (intro.data.row as { id: string }).id,
      track_id: MEDITATE_ID,
      body: "Pitch body for Meditate sync.",
    },
    ops,
  );
  assertEquals(draft2.status, 422);
  assertEquals(draft2.data.code, "sync_eligibility_blocked");
  assertEquals(draft2.data.drafted, false);
  assertEquals(draft2.data.inferred_eligibility, false);
});

Deno.test("inactive / blocked configured tracks reject research association", async () => {
  const sb = mockSb({
    settings: { sync_research_config: defaultConfig },
    tracks: [{ id: PRADA_ID, name: "Neva Too Much Prada" }],
  });
  const ops = {
    kind: "claude_sync_discovery" as const,
    userId: null,
    label: "claude_sync_discovery",
  };
  const res = await createSyncTarget(
    sb as never,
    {
      person_name: "Lib Contact",
      company_name: "Library",
      role_category: "production_music_library",
      official_url: "https://example.com/lib",
      verified_contact_path: "lib@example.com",
      source_evidence: "site",
      associated_track_id: PRADA_ID,
    },
    ops,
  );
  assertEquals(res.status, 422);
  assertEquals(res.data.code, "sync_song_not_allowlisted");
});

Deno.test("attributionFrom never uses caller input", () => {
  const ops = {
    kind: "claude_sync_discovery" as const,
    userId: null,
    label: "claude_sync_discovery",
  };
  const attr = attributionFrom(ops);
  assertEquals(attr.actor_kind, "claude_sync_discovery");
  assertEquals(
    syncTargetDedupeKey({
      person_name: "A",
      company_name: "B",
      role_category: "music_supervisor",
      official_url: "https://x",
      verified_contact_path: "a@b.c",
    }).includes("music_supervisor"),
    true,
  );
});

Deno.test("authorizeAction denies Claude sync approve/submit", async () => {
  await withEnv({
    CLAUDE_SYNC_DISCOVERY_SECRET: "sync-secret",
    ARTIST_USER_ID: "fendi-exact-id",
  }, async () => {
    const fakeSb = { from: () => ({ select: () => ({ eq: () => ({ eq: () => ({ maybeSingle: async () => ({ data: null }) }) }) }) }) } as never;
    const denied = await authorizeAction(
      "approve_sync_outreach",
      req({ "x-claude-sync-discovery-secret": "sync-secret" }),
      fakeSb,
    );
    assertEquals(denied.ok, false);

    const gateDenied = await authorizeAction(
      "approve_sync_eligibility",
      req({ "x-claude-sync-discovery-secret": "sync-secret" }),
      fakeSb,
    );
    assertEquals(gateDenied.ok, false);

    const submitDenied = await authorizeAction(
      "submit_sync_outreach",
      req({ "x-claude-sync-discovery-secret": "sync-secret" }),
      fakeSb,
    );
    assertEquals(submitDenied.ok, false);
  });
});

const scopedConfig = {
  ...defaultConfig,
  operating_scope_track_ids: [MEDITATE_ID],
};

function eligibleTrack(id: string, name: string) {
  return {
    id,
    name,
    approved_song_dna_version_id: "dna-1",
    has_sample: "no",
    assets_ready: true,
    splits_ready: true,
    splits_ready_source: "authoritative_final",
    publishing_ready: true,
    unresolved_rights_exception: false,
    sample_declaration_approved_at: "2026-09-01T00:00:00Z",
    sample_declaration_approved_by: "fendi",
    sync_approved_at: "2026-09-01T00:00:00Z",
    sync_approved_by: "fendi",
    sync_eligible: true,
  };
}

function approvedDna(trackId: string) {
  return {
    id: "dna-1",
    track_id: trackId,
    approval_state: "approved",
    sample_declaration: "no",
    sync_recommendation: "approved",
    approved_lanes: ["rap"],
    excluded_lanes: [],
    payload: {},
  };
}

Deno.test("operating scope: active ∩ scope only; titles are not the gate", () => {
  const scoped = parseSyncResearchConfig(scopedConfig);
  assertEquals(inDiscoveryScope(scoped, MEDITATE_ID), true);
  assertEquals(isInOperatingScope(scoped, MEDITATE_ID), true);
  const bothActive = parseSyncResearchConfig({
    version: 1,
    default_status: "inactive",
    tracks: {
      [MEDITATE_ID]: { status: "active_research" },
      [DFM_ID]: { status: "active_research" },
    },
    operating_scope_track_ids: [MEDITATE_ID],
  });
  assertEquals(inDiscoveryScope(bothActive, MEDITATE_ID), true);
  assertEquals(inDiscoveryScope(bothActive, DFM_ID), false);
  const paused = parseSyncResearchConfig({
    ...bothActive,
    operating_scope_track_ids: [],
  });
  assertEquals(inDiscoveryScope(paused, MEDITATE_ID), false);
});

Deno.test("operating scope: in-scope track can be researched; out-of-scope active campaign cannot", async () => {
  const bothActive = {
    version: 1,
    default_status: "inactive",
    tracks: {
      [MEDITATE_ID]: { status: "active_research" },
      [DFM_ID]: { status: "active_research" },
    },
    operating_scope_track_ids: [MEDITATE_ID],
  };
  const sb = mockSb({
    settings: { sync_research_config: bothActive },
    tracks: [eligibleTrack(MEDITATE_ID, "Meditate"), eligibleTrack(DFM_ID, "out-of-scope")],
    dna: [approvedDna(MEDITATE_ID), { ...approvedDna(DFM_ID), id: "dna-2", track_id: DFM_ID }],
  });
  const ops = { kind: "claude_sync_discovery" as const, userId: null, label: "claude_sync_discovery" };
  const ok = await createSyncTarget(sb as never, {
    person_name: "In Scope",
    company_name: "House",
    role_category: "music_supervisor",
    official_url: "https://example.com/in",
    verified_contact_path: "in@example.com",
    source_evidence: "page",
    associated_track_id: MEDITATE_ID,
  }, ops);
  assertEquals(ok.status, 200);
  const blocked = await createSyncTarget(sb as never, {
    person_name: "Out Scope",
    company_name: "House",
    role_category: "music_supervisor",
    official_url: "https://example.com/out",
    verified_contact_path: "out@example.com",
    source_evidence: "page",
    associated_track_id: DFM_ID,
  }, ops);
  assertEquals(blocked.status, 422);
  assertEquals(blocked.data.code, "sync_song_not_allowlisted");
});

Deno.test("operating scope: pausing a campaign removes it from discovery immediately", async () => {
  const paused = {
    version: 1,
    default_status: "inactive",
    tracks: { [MEDITATE_ID]: { status: "inactive" } },
    operating_scope_track_ids: [MEDITATE_ID],
  };
  const sb = mockSb({
    settings: { sync_research_config: paused },
    tracks: [eligibleTrack(MEDITATE_ID, "Meditate")],
    dna: [approvedDna(MEDITATE_ID)],
  });
  const ops = { kind: "claude_sync_discovery" as const, userId: null, label: "claude_sync_discovery" };
  const work = await getSyncDiscoveryWork(sb as never, ops);
  assertEquals((work.data.active_research_track_ids as string[]).length, 0);
  const draft = await draftSyncPitch(sb as never, {
    opportunity_id: crypto.randomUUID(),
    track_id: MEDITATE_ID,
    body: "draft body",
  }, ops);
  assertEquals(draft.status, 422);
  assertEquals(draft.data.code, "sync_research_track_inactive");
});

Deno.test("operating scope: only Fendi may change it; Claude and Grok cannot", async () => {
  await withEnv({
    ARTIST_USER_ID: "fendi-exact-id",
    CLAUDE_SYNC_DISCOVERY_SECRET: "sync-secret",
    GROK_PLAYLIST_CONTROL_SECRET: "grok-secret",
  }, async () => {
    const sb = mockSb({ settings: { sync_research_config: scopedConfig } });
    const claude = resolveOpsActor(null, req({ "x-claude-sync-discovery-secret": "sync-secret" }));
    const grok = resolveOpsActor(null, req({ "x-grok-playlist-control-secret": "grok-secret" }));
    const fendi = resolveOpsActor({ kind: "user", userId: "fendi-exact-id", isAdmin: true }, null);
    assertEquals(can(claude, "set_sync_operating_scope"), false);
    assertEquals(can(grok, "set_sync_operating_scope"), false);
    assertEquals(can(fendi, "set_sync_operating_scope"), true);
    const denied = await setSyncOperatingScope(sb as never, { operating_scope_track_ids: [DFM_ID] }, claude);
    assertEquals(denied.status, 403);
    const grokDenied = await setSyncOperatingScope(sb as never, { operating_scope_track_ids: [DFM_ID] }, grok);
    assertEquals(grokDenied.status, 403);
    const granted = await setSyncOperatingScope(sb as never, { operating_scope_track_ids: [MEDITATE_ID] }, fendi);
    assertEquals(granted.status, 200);
    const admin = resolveOpsActor({ kind: "user", userId: "someone-else", isAdmin: true }, null);
    const upsertDenied = await upsertOpsSetting(
      sb as never,
      { setting_key: "sync_research_config", setting_value: { operating_scope_track_ids: [DFM_ID] } },
      admin,
    );
    assertEquals(upsertDenied.status, 403);
    assert(FENDI_LOCKED_OPS_SETTING_KEYS.has("sync_research_config"));
    assert(FENDI_LOCKED_OPS_SETTING_KEYS.has("sync_song_allowlist"));
  });
});

Deno.test("sync email submit: test-mode provider accept marks submitted; caller copy rejected", async () => {
  await withEnv({
    GROK_PLAYLIST_CONTROL_SECRET: "grok-secret",
    AGH_PROVIDER_TEST_MODE: "1",
    AGH_TEST_MODE: "1",
  }, async () => {
    const draftId = crypto.randomUUID();
    const oppId = crypto.randomUUID();
    const targetId = crypto.randomUUID();
    const sb = mockSb({
      settings: { sync_research_config: scopedConfig },
      tracks: [eligibleTrack(MEDITATE_ID, "Meditate")],
      dna: [approvedDna(MEDITATE_ID)],
      targets: [{
        id: targetId,
        status: "verified",
        date_verified: "2026-09-01T00:00:00Z",
        verified_contact_path: "supervisor@example.com",
        person_name: "Fixture Supervisor",
        company_name: "Fixture Co",
      }],
      opportunities: [{ id: oppId, sync_target_id: targetId, status: "drafted" }],
      drafts: [{
        id: draftId,
        opportunity_id: oppId,
        track_id: MEDITATE_ID,
        status: "approved",
        subject: "server subject",
        body: "server body",
        song_dna_version_id: "dna-1",
        approved_by: "grok_playlist_control",
        approved_by_label: "grok_playlist_control",
        approved_at: "2026-09-15T12:00:00Z",
      }],
    });
    const grok = resolveOpsActor(null, req({ "x-grok-playlist-control-secret": "grok-secret" }));
    const copyReject = await submitSyncOutreach(sb as never, {
      draft_id: draftId,
      subject: "caller subject",
      body: "caller body",
    }, grok);
    assertEquals(copyReject.status, 400);
    assertEquals(copyReject.data.code, "caller_copy_override_rejected");

    const sent = await submitSyncOutreach(sb as never, { draft_id: draftId, submission_channel: "email" }, grok);
    assertEquals(sent.status, 200);
    assertEquals(sent.data.submitted, true);
    assert(String(sent.data.provider_message_id || "").startsWith("test_"));
    assertStringIncludes(String(sent.data.from_address ?? ""), "fendifrost.com");
    const log = sent.data.licensing_pitch_log as {
      approved_by?: string;
      sent_by?: string;
      from_address?: string;
      dispatched_via?: string;
      draft_id?: string;
      resend_message_id?: string;
      terms_status_at_send?: string;
      fee_status_at_send?: string;
      audit_result?: string;
    } | null;
    assert(log);
    assertEquals(log.approved_by, "grok_playlist_control");
    assertEquals(log.sent_by, "grok_playlist_control");
    assertEquals(log.dispatched_via, "submit_sync_outreach");
    assert(log.resend_message_id ? String(log.resend_message_id).startsWith("test_") : true);
    assertEquals(log.draft_id, draftId);
    assertStringIncludes(String(log.from_address ?? ""), "fendifrost.com");
    assertEquals(log.terms_status_at_send, "unknown");
    assertEquals(log.fee_status_at_send, "no_positive_fee");
    assertEquals(log.audit_result, "PASS");
    assert(log.resend_message_id);
    const replay = await submitSyncOutreach(sb as never, { draft_id: draftId, submission_channel: "email" }, grok);
    assertEquals(replay.data.idempotent_replay, true);
  });
});

Deno.test("sync email submit: forced provider failure stays send_failed and retryable", async () => {
  await withEnv({
    GROK_PLAYLIST_CONTROL_SECRET: "grok-secret",
    AGH_PROVIDER_TEST_MODE: "1",
    AGH_PROVIDER_FORCE_FAILURE: "simulated provider 502",
  }, async () => {
    const draftId = crypto.randomUUID();
    const oppId = crypto.randomUUID();
    const targetId = crypto.randomUUID();
    const sb = mockSb({
      tracks: [eligibleTrack(MEDITATE_ID, "Meditate")],
      dna: [approvedDna(MEDITATE_ID)],
      targets: [{
        id: targetId,
        status: "verified",
        verified_contact_path: "supervisor@example.com",
      }],
      opportunities: [{ id: oppId, sync_target_id: targetId }],
      drafts: [{
        id: draftId,
        opportunity_id: oppId,
        track_id: MEDITATE_ID,
        status: "approved",
        subject: "s",
        body: "b",
      }],
    });
    const grok = resolveOpsActor(null, req({ "x-grok-playlist-control-secret": "grok-secret" }));
    const failed = await submitSyncOutreach(sb as never, { draft_id: draftId, submission_channel: "email" }, grok);
    assertEquals(failed.status, 502);
    assertEquals(failed.data.submitted, false);
    assertEquals(failed.data.retryable, true);
    assertEquals((failed.data.draft as { status: string }).status, "send_failed");
  });
});

Deno.test("sync email dry_run previews From address and does not mark submitted", async () => {
  await withEnv({
    GROK_PLAYLIST_CONTROL_SECRET: "grok-secret",
    FROM_EMAIL: "pitches@fendifrost.com",
  }, async () => {
    const draftId = crypto.randomUUID();
    const oppId = crypto.randomUUID();
    const targetId = crypto.randomUUID();
    const sb = mockSb({
      tracks: [eligibleTrack(MEDITATE_ID, "Meditate")],
      dna: [approvedDna(MEDITATE_ID)],
      targets: [{
        id: targetId,
        status: "verified",
        verified_contact_path: "supervisor@example.com",
        company_name: "Fixture Co",
      }],
      opportunities: [{ id: oppId, sync_target_id: targetId }],
      drafts: [{
        id: draftId,
        opportunity_id: oppId,
        track_id: MEDITATE_ID,
        status: "approved",
        subject: "server subject",
        body: "server body",
      }],
      licensingPitches: [],
    });
    const grok = resolveOpsActor(null, req({ "x-grok-playlist-control-secret": "grok-secret" }));
    const preview = await submitSyncOutreach(sb as never, {
      draft_id: draftId,
      submission_channel: "email",
      dry_run: true,
    }, grok);
    assertEquals(preview.status, 200);
    assertEquals(preview.data.dry_run, true);
    assertEquals(preview.data.submitted, false);
    assertEquals(preview.data.would_send, true);
    assertEquals(preview.data.from_address, "Fendi Frost <pitches@fendifrost.com>");
    assertEquals(preview.data.to, "supervisor@example.com");
    assertEquals(preview.data.audit_result, "PASS");
    assertEquals(preview.data.terms_status_at_send, "unknown");
    assertEquals(preview.data.fee_status_at_send, "no_positive_fee");
    assertEquals((sb as { _state: { drafts: { status: string }[] } })._state.drafts[0].status, "approved");
    assertEquals((sb as { _state: { licensingPitches: unknown[] } })._state.licensingPitches.length, 0);
  });
});

Deno.test("submit_sync_outreach test_mode + SYNC_FROM_EMAIL; Gmail From is rejected", async () => {
  await withEnv({
    GROK_PLAYLIST_CONTROL_SECRET: "grok-secret",
    SYNC_FROM_EMAIL: "sync@fendifrost.com",
  }, async () => {
    const draftId = crypto.randomUUID();
    const oppId = crypto.randomUUID();
    const targetId = crypto.randomUUID();
    const sb = mockSb({
      tracks: [eligibleTrack(MEDITATE_ID, "Meditate")],
      dna: [approvedDna(MEDITATE_ID)],
      targets: [{
        id: targetId,
        status: "verified",
        verified_contact_path: "supervisor@example.com",
        person_name: "Fixture Supervisor",
      }],
      opportunities: [{ id: oppId, sync_target_id: targetId }],
      drafts: [{
        id: draftId,
        opportunity_id: oppId,
        track_id: MEDITATE_ID,
        status: "approved",
        subject: "server subject",
        body: "server body",
        approved_by: "grok_playlist_control",
        approved_by_label: "grok_playlist_control",
      }],
    });
    const grok = resolveOpsActor(null, req({ "x-grok-playlist-control-secret": "grok-secret" }));
    const sent = await runSyncControlAction(
      "submit_sync_outreach",
      { draft_id: draftId, submission_channel: "email", test_mode: true },
      sb as never,
      null,
      req({ "x-grok-playlist-control-secret": "grok-secret" }),
    );
    assertEquals(sent.status, 200);
    assertEquals(sent.data.submitted, true);
    assert(String(sent.data.provider_message_id || "").startsWith("test_"));
    assertEquals(sent.data.from_address, "Fendi Frost <sync@fendifrost.com>");
    const log = sent.data.licensing_pitch_log as {
      sent_by?: string;
      approved_by?: string;
      resend_message_id?: string;
      dispatched_via?: string;
    } | null;
    assertEquals(log?.approved_by, "grok_playlist_control");
    assertEquals(log?.sent_by, grok.kind);
    assertEquals(log?.dispatched_via, "submit_sync_outreach");
    assert(String(log?.resend_message_id || "").startsWith("test_"));
  });

  await withEnv({
    GROK_PLAYLIST_CONTROL_SECRET: "grok-secret",
    SYNC_FROM_EMAIL: "fendifrost@gmail.com",
    FROM_EMAIL: "pitches@fendifrost.com",
  }, async () => {
    const draftId = crypto.randomUUID();
    const oppId = crypto.randomUUID();
    const targetId = crypto.randomUUID();
    const sb = mockSb({
      tracks: [eligibleTrack(MEDITATE_ID, "Meditate")],
      dna: [approvedDna(MEDITATE_ID)],
      targets: [{
        id: targetId,
        status: "verified",
        verified_contact_path: "supervisor@example.com",
      }],
      opportunities: [{ id: oppId, sync_target_id: targetId }],
      drafts: [{
        id: draftId,
        opportunity_id: oppId,
        track_id: MEDITATE_ID,
        status: "approved",
        subject: "s",
        body: "b",
      }],
    });
    const grok = resolveOpsActor(null, req({ "x-grok-playlist-control-secret": "grok-secret" }));
    const preview = await submitSyncOutreach(sb as never, {
      draft_id: draftId,
      submission_channel: "email",
      dry_run: true,
    }, grok);
    assertEquals(preview.data.from_address, "Fendi Frost <pitches@fendifrost.com>");
    assertFalse(String(preview.data.from_address ?? "").includes("gmail.com"));
  });
});

Deno.test("sync web_form submit is awaiting_manual_submission until Grok records evidence", async () => {
  await withEnv({ GROK_PLAYLIST_CONTROL_SECRET: "grok-secret", AGH_PROVIDER_TEST_MODE: "1" }, async () => {
    const draftId = crypto.randomUUID();
    const oppId = crypto.randomUUID();
    const targetId = crypto.randomUUID();
    const sb = mockSb({
      tracks: [eligibleTrack(MEDITATE_ID, "Meditate")],
      dna: [approvedDna(MEDITATE_ID)],
      targets: [{ id: targetId, status: "verified", verified_contact_path: "https://form.example" }],
      opportunities: [{ id: oppId, sync_target_id: targetId }],
      drafts: [{
        id: draftId,
        opportunity_id: oppId,
        track_id: MEDITATE_ID,
        status: "approved",
        subject: "s",
        body: "b",
      }],
    });
    const grok = resolveOpsActor(null, req({ "x-grok-playlist-control-secret": "grok-secret" }));
    const packet = await submitSyncOutreach(sb as never, { draft_id: draftId, submission_channel: "web_form" }, grok);
    assertEquals(packet.status, 200);
    assertEquals(packet.data.submitted, false);
    assertEquals(packet.data.awaiting_manual_submission, true);
    assertEquals((packet.data.draft as { status: string }).status, "awaiting_manual_submission");
    const recorded = await recordManualSyncOutreachSubmission(sb as never, {
      draft_id: draftId,
      submission_evidence: "external confirmation #123",
    }, grok);
    assertEquals(recorded.status, 200);
    assertEquals(recorded.data.submitted, true);
  });
});

Deno.test("sync gate parsers: sample_declaration and YES/NO decision; caller has_sample still rejected", () => {
  assertEquals(parseSampleDeclarationInput(undefined), null);
  assertEquals(parseSampleDeclarationInput("yes"), "yes");
  assertEquals(parseSampleDeclarationInput("NO"), "no");
  assertEquals(parseSampleDeclarationInput("unknown"), "unknown");
  assertEquals(parseSampleDeclarationInput("maybe"), "invalid");
  assertEquals(parseSyncEligibilityDecision(undefined), "yes");
  assertEquals(parseSyncEligibilityDecision("yes"), "yes");
  assertEquals(parseSyncEligibilityDecision("no"), "no");
  assertEquals(parseSyncEligibilityDecision("revoke"), "no");
  assertEquals(parseSyncEligibilityDecision("maybe"), "invalid");
  assertEquals(rejectCallerSyncIdentity({ has_sample: "no" }), "caller-supplied has_sample is rejected");
  assertEquals(rejectCallerSyncIdentity({ sample_declaration: "no" }), null);
  assertEquals(rejectCallerSyncIdentity({ decision: "no" }), null);
  assertEquals(isSyncGateAction("get_sync_eligibility"), true);
  assertEquals(ACTION_SPEC.get_sync_eligibility.cls, "authenticated-read");
});

Deno.test("allowlist is one setting: an explicit list replaces the Meditate seed", async () => {
  const auraId = DFM_ID;
  const sb = mockSb({
    settings: { sync_song_allowlist: ["Aura"] },
    tracks: [
      { id: MEDITATE_ID, name: "Meditate" },
      { id: auraId, name: "Aura" },
    ],
  });
  const ops = { kind: "claude_sync_discovery" as const, userId: null, label: "claude_sync_discovery" };
  const denied = await createSyncTarget(sb as never, {
    person_name: "A",
    company_name: "House",
    role_category: "music_supervisor",
    official_url: "https://example.com/a",
    verified_contact_path: "a@example.com",
    source_evidence: "contact page, no fee stated",
    associated_track_id: MEDITATE_ID,
  }, ops);
  assertEquals(denied.status, 422);
  assertEquals(denied.data.code, "sync_song_not_allowlisted");
  const allowed = await createSyncTarget(sb as never, {
    person_name: "B",
    company_name: "House",
    role_category: "music_supervisor",
    official_url: "https://example.com/b",
    verified_contact_path: "b@example.com",
    source_evidence: "contact page, terms unknown",
    associated_track_id: auraId,
  }, ops);
  assertEquals(allowed.status, 200);
  assertEquals((sb as { _state: { supervisors: { email?: string }[] } })._state.supervisors[0]?.email, "b@example.com");
});

Deno.test("sync discovery blocks positive fees and still accepts unknown terms", async () => {
  const sb = mockSb({
    settings: {},
    tracks: [{ id: MEDITATE_ID, name: "Meditate" }],
  });
  const ops = { kind: "claude_sync_discovery" as const, userId: null, label: "claude_sync_discovery" };
  const taxi = await createSyncTarget(sb as never, {
    company_name: "Taxi",
    role_category: "sync_agent",
    official_url: "https://www.taxi.com/join",
    verified_contact_path: "https://www.taxi.com/join",
    source_evidence: "Paid membership required to submit",
    associated_track_id: MEDITATE_ID,
  }, ops);
  assertEquals(taxi.status, 422);
  assertEquals(taxi.data.code, "sync_positive_fee");
  const submithub = await createSyncTarget(sb as never, {
    company_name: "Hub",
    role_category: "sync_agent",
    official_url: "https://www.submithub.com/submit",
    verified_contact_path: "pitches@example.com",
    source_evidence: "per submission credits",
    associated_track_id: MEDITATE_ID,
  }, ops);
  assertEquals(submithub.status, 422);
  assertEquals(submithub.data.code, "sync_positive_fee");
  const songtradrFree = await createSyncTarget(sb as never, {
    company_name: "Songtradr",
    role_category: "licensing_agency",
    official_url: "https://www.songtradr.com/",
    verified_contact_path: "hello@songtradr.example",
    source_evidence: "Open catalogue submission. No fee stated.",
    associated_track_id: MEDITATE_ID,
  }, ops);
  assertEquals(songtradrFree.status, 200);
  const songtradrPaid = await createSyncTarget(sb as never, {
    company_name: "Songtradr Premium",
    role_category: "licensing_agency",
    official_url: "https://www.songtradr.com/pricing",
    verified_contact_path: "premium@songtradr.example",
    source_evidence: "Premium tier. Credits required to submit.",
    associated_track_id: MEDITATE_ID,
  }, ops);
  assertEquals(songtradrPaid.status, 422);
  assertEquals(songtradrPaid.data.code, "sync_positive_fee");
  const patreon = await createSyncTarget(sb as never, {
    company_name: "Resonant",
    role_category: "sync_agent",
    official_url: "https://resonant.example/submissions",
    source_evidence: "Free submissions paused. Only open route is paid Patreon = pay-to-play.",
    associated_track_id: MEDITATE_ID,
  }, ops);
  assertEquals(patreon.status, 422);
  assertEquals(patreon.data.code, "sync_positive_fee");
});

Deno.test("new sync drafts are pending and fendi-authored rows are not sent", async () => {
  await withEnv({
    GROK_PLAYLIST_CONTROL_SECRET: "grok-secret",
    AGH_PROVIDER_TEST_MODE: "1",
  }, async () => {
    const oppId = crypto.randomUUID();
    const targetId = crypto.randomUUID();
    const sb = mockSb({
      settings: { sync_research_config: defaultConfig },
      tracks: [eligibleTrack(MEDITATE_ID, "Meditate")],
      dna: [approvedDna(MEDITATE_ID)],
      targets: [{
        id: targetId,
        status: "verified",
        date_verified: "2026-11-01T00:00:00Z",
        verified_contact_path: "supervisor@example.com",
        company_name: "Fixture Co",
        submission_policy: "free_unsolicited",
        source_evidence: "no fee stated",
      }],
      opportunities: [{
        id: oppId,
        sync_target_id: targetId,
        source_url: "https://example.com/policy",
        source_evidence: "submission policy, no fee stated",
        status: "open",
      }],
    });
    const claude = { kind: "claude_sync_discovery" as const, userId: null, label: "claude_sync_discovery" };
    const drafted = await draftSyncPitch(sb as never, {
      opportunity_id: oppId,
      track_id: MEDITATE_ID,
      body: "Server composed pitch.",
      subject: "Meditate for licensing",
    }, claude);
    assertEquals(drafted.status, 200);
    const draft = drafted.data.draft as { status: string; generated_by: string };
    assertEquals(draft.status, "pending");
    assertEquals(draft.generated_by, "claude_sync_discovery");
    assertEquals(drafted.data.approved, false);
    assertEquals(drafted.data.sent, false);

    const grok = resolveOpsActor(null, req({ "x-grok-playlist-control-secret": "grok-secret" }));
    const approved = await approveSyncOutreach(sb as never, { draft_id: (drafted.data.draft as { id: string }).id }, grok);
    assertEquals(approved.status, 200);
    assertEquals((approved.data.draft as { status: string }).status, "approved");
    const preview = await submitSyncOutreach(sb as never, {
      draft_id: (drafted.data.draft as { id: string }).id,
      submission_channel: "email",
      dry_run: true,
    }, grok);
    assertEquals(preview.status, 200);
    assertEquals(preview.data.dry_run, true);
    assertEquals(preview.data.submitted, false);
    assertEquals(preview.data.would_send, true);
    assertEquals(preview.data.audit_result, "PASS");
    assertEquals(preview.data.terms_status_at_send, "free");
    assertEquals(preview.data.fee_status_at_send, "no_positive_fee");
    assertEquals(preview.data.from_address, "Fendi Frost <pitches@fendifrost.com>");
    assertEquals((sb as { _state: { licensingPitches: unknown[] } })._state.licensingPitches.length, 0);
    assertEquals(
      (sb as { _state: { drafts: { id?: string; status?: string }[] } })._state.drafts
        .find((row) => row.id === (drafted.data.draft as { id: string }).id)?.status,
      "approved",
    );

    const fendiDraftId = crypto.randomUUID();
    const state = (sb as { _state: { drafts: Record<string, unknown>[] } })._state;
    state.drafts.push({
      id: fendiDraftId,
      opportunity_id: oppId,
      track_id: MEDITATE_ID,
      status: "approved",
      subject: "handwritten",
      body: "handwritten",
      generated_by: "fendi",
    });
    const refused = await submitSyncOutreach(sb as never, {
      draft_id: fendiDraftId,
      submission_channel: "email",
      dry_run: true,
    }, grok);
    assertEquals(refused.status, 409);
    assertEquals(refused.data.code, "fendi_authored_immutable");
    assertEquals(state.drafts.find((row) => row.id === fendiDraftId)?.status, "approved");
  });
});

Deno.test("submit rejects a song that is not on the allowlist before any provider call", async () => {
  await withEnv({ GROK_PLAYLIST_CONTROL_SECRET: "grok-secret", AGH_PROVIDER_TEST_MODE: "1" }, async () => {
    const draftId = crypto.randomUUID();
    const oppId = crypto.randomUUID();
    const sb = mockSb({
      tracks: [{ id: DFM_ID, name: "Designed For Me (Control)" }],
      opportunities: [{ id: oppId, sync_target_id: null }],
      drafts: [{
        id: draftId,
        opportunity_id: oppId,
        track_id: DFM_ID,
        status: "approved",
        subject: "s",
        body: "b",
      }],
    });
    const grok = resolveOpsActor(null, req({ "x-grok-playlist-control-secret": "grok-secret" }));
    const denied = await submitSyncOutreach(sb as never, {
      draft_id: draftId,
      submission_channel: "email",
      dry_run: true,
    }, grok);
    assertEquals(denied.status, 422);
    assertEquals(denied.data.code, "sync_song_not_allowlisted");
    assertEquals((sb as { _state: { drafts: { status: string }[] } })._state.drafts[0].status, "approved");
    assertEquals((sb as { _state: { licensingPitches: unknown[] } })._state.licensingPitches.length, 0);
  });
});

Deno.test("DNA sync_recommendation vs computed eligibility is surfaced, never silently merged", () => {
  assertEquals(dnaConflictsWithComputedEligibility("approved", false), true);
  assertEquals(dnaConflictsWithComputedEligibility("blocked", true), true);
  assertEquals(dnaConflictsWithComputedEligibility("candidate", true), true);
  assertEquals(dnaConflictsWithComputedEligibility("approved", true), false);
  assertEquals(dnaConflictsWithComputedEligibility("blocked", false), false);
  assertEquals(dnaConflictsWithComputedEligibility(null, false), false);
});
