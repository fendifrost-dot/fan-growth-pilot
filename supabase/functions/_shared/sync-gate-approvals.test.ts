/**
 * Sync-gate approval recording, Grok ops flags, and DNA recommendation blockers.
 */
import { assert, assertEquals, assertFalse } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { can, resolveOpsActor } from "./ops-actors.ts";
import { authorizeAction } from "./outreach-auth.ts";
import { evaluateSyncEligibility } from "./sync-eligibility.ts";
import {
  approvalWriteFailure,
  approveSampleDeclaration,
  approveSyncEligibility,
  updateSyncGateOpsFlags,
} from "./sync-gate.ts";
import type { Actor } from "./outreach-auth.ts";

const TRACK_ID = "506ad12f-9e2e-450c-b2e9-f3d10670c015";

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

function gateSb(track: Record<string, unknown>, dna: Record<string, unknown> | null) {
  const state = {
    track: { ...track },
    dna,
    lastPatch: null as Record<string, unknown> | null,
    failUpdate: null as string | null,
  };

  const api = {
    from(table: string) {
      const filters: { col: string; val: unknown }[] = [];
      const chain: Record<string, unknown> = {
        select() {
          return chain;
        },
        eq(col: string, val: unknown) {
          filters.push({ col, val });
          return chain;
        },
        not() {
          return chain;
        },
        limit() {
          return chain;
        },
        maybeSingle: async () => {
          if (table === "tracks") return { data: { ...state.track }, error: null };
          if (table === "song_dna_versions") return { data: state.dna, error: null };
          return { data: null, error: null };
        },
        single: async () => ({ data: { ...state.track }, error: null }),
        then: (resolve: (v: { data: unknown[]; error: null }) => unknown) => {
          if (table === "private_license_evidence") {
            return Promise.resolve({ data: [], error: null }).then(resolve);
          }
          return Promise.resolve({ data: [], error: null }).then(resolve);
        },
        update(patch: Record<string, unknown>) {
          state.lastPatch = patch;
          Object.assign(state.track, patch);
          return {
            eq() {
              return {
                select() {
                  return {
                    single: async () => {
                      if (state.failUpdate) {
                        return { data: null, error: { message: state.failUpdate } };
                      }
                      return { data: { ...state.track }, error: null };
                    },
                  };
                },
                then: (resolve: (v: { data: null; error: null }) => unknown) =>
                  Promise.resolve({ data: null, error: null }).then(resolve),
              };
            },
          };
        },
      };
      return chain;
    },
    _state: state,
  };
  return api;
}

const fendiOps = {
  kind: "fendi" as const,
  userId: "fendi-exact-id",
  label: "fendi",
};

const grokOps = {
  kind: "grok_playlist_control" as const,
  userId: null,
  label: "grok_playlist_control",
};

Deno.test("timestamps without approved_by still block sample and sync approval", () => {
  const decision = evaluateSyncEligibility({
    track: {
      id: TRACK_ID,
      approved_song_dna_version_id: "dna-1",
      has_sample: "no",
      assets_ready: true,
      publishing_ready: true,
      splits_ready: true,
      splits_ready_source: "authoritative_final",
      sample_declaration_approved_at: "2026-09-12T17:38:55.489Z",
      sample_declaration_approved_by: null,
      sync_approved_at: "2026-09-12T17:38:55.489Z",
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
  assertEquals(decision.eligible, false);
  assert(decision.blockers.includes("fendi_sample_declaration_approval"));
  assert(decision.blockers.includes("fendi_sync_approval"));
});

Deno.test("approved DNA sync_recommendation blocked keeps sync ineligible", () => {
  const decision = evaluateSyncEligibility({
    track: {
      id: TRACK_ID,
      approved_song_dna_version_id: "dna-1",
      has_sample: "no",
      assets_ready: true,
      publishing_ready: true,
      splits_ready: true,
      splits_ready_source: "authoritative_final",
      sample_declaration_approved_at: "2026-09-12T17:38:55.489Z",
      sample_declaration_approved_by: "fendi",
      sync_approved_at: "2026-09-12T17:38:55.489Z",
      sync_approved_by: "fendi",
    },
    dna: {
      id: "dna-1",
      approval_state: "approved",
      sample_declaration: "no",
      sync_recommendation: "blocked",
      payload: {},
    },
    privateLicenseVerified: false,
  });
  assertEquals(decision.eligible, false);
  assert(decision.blockers.includes("fendi_sync_approval"));
  assert(decision.reasons.some((r) => r.includes("sync_recommendation")));
});

Deno.test("Fendi sample and sync approvals record the fendi actor label", async () => {
  const sb = gateSb(
    {
      id: TRACK_ID,
      name: "Meditate",
      approved_song_dna_version_id: "dna-1",
      has_sample: "unknown",
      assets_ready: false,
      publishing_ready: false,
      splits_ready: false,
      splits_ready_source: "none",
    },
    {
      id: "dna-1",
      approval_state: "approved",
      sample_declaration: "no",
      sync_recommendation: "blocked",
      payload: {},
    },
  );

  const sample = await approveSampleDeclaration(
    sb as never,
    { track_id: TRACK_ID, sample_declaration: "no" },
    fendiOps,
  );
  assertEquals(sample.status, 200);
  assertEquals(sb._state.track.sample_declaration_approved_by, "fendi");
  assertEquals(sb._state.track.has_sample, "no");

  const sync = await approveSyncEligibility(
    sb as never,
    { track_id: TRACK_ID, decision: "yes" },
    fendiOps,
  );
  assertEquals(sync.status, 200);
  assertEquals(sb._state.track.sync_approved_by, "fendi");
});

Deno.test("uuid approved_by write failure is reported and does not invent an approver", async () => {
  const mapped = approvalWriteFailure('invalid input syntax for type uuid: "fendi"');
  assertEquals(mapped.status, 500);
  assertEquals(mapped.data.code, "approved_by_column_type_mismatch");

  const sb = gateSb({ id: TRACK_ID, name: "Meditate" }, null);
  sb._state.failUpdate = 'invalid input syntax for type uuid: "fendi"';
  const sample = await approveSampleDeclaration(
    sb as never,
    { track_id: TRACK_ID, sample_declaration: "no" },
    fendiOps,
  );
  assertEquals(sample.status, 500);
  assertEquals(sample.data.code, "approved_by_column_type_mismatch");
});

Deno.test("Grok can set publishing_ready and assets_ready, not Fendi approvals", async () => {
  const sb = gateSb(
    {
      id: TRACK_ID,
      name: "Meditate",
      assets_ready: false,
      publishing_ready: false,
      splits_ready: false,
    },
    null,
  );
  const ok = await updateSyncGateOpsFlags(
    sb as never,
    { track_id: TRACK_ID, publishing_ready: true, assets_ready: true },
    grokOps,
  );
  assertEquals(ok.status, 200);
  assertEquals(sb._state.track.publishing_ready, true);
  assertEquals(sb._state.track.assets_ready, true);

  const deniedApproval = await updateSyncGateOpsFlags(
    sb as never,
    { track_id: TRACK_ID, publishing_ready: true, sync_approved_at: "2026-12-26T00:00:00Z" },
    grokOps,
  );
  assertEquals(deniedApproval.status, 403);
  assertEquals(deniedApproval.data.code, "fendi_only_field");

  const grokSample = await approveSampleDeclaration(
    sb as never,
    { track_id: TRACK_ID, sample_declaration: "no" },
    grokOps,
  );
  assertEquals(grokSample.status, 403);
});

Deno.test("Grok may draft Song DNA and set ops flags; cannot approve DNA, sample, sync, or finalize splits", async () => {
  await withEnv({
    GROK_PLAYLIST_CONTROL_SECRET: "grok-secret",
    ARTIST_USER_ID: "fendi-exact-id",
  }, async () => {
    const grok = resolveOpsActor(null, req({ "x-grok-playlist-control-secret": "grok-secret" }));
    assertEquals(can(grok, "draft_song_dna"), true);
    assertEquals(can(grok, "submit_song_dna_for_review"), true);
    assertEquals(can(grok, "approve_song_dna"), false);
    assertEquals(can(grok, "update_sync_gate_ops_flags"), true);
    assertEquals(can(grok, "finalize_split_sheet"), false);
    assertEquals(can(grok, "verify_split_sheet_evidence"), false);

    const fakeSb = {
      from: () => ({
        select: () => ({
          eq: () => ({
            maybeSingle: async () => ({ data: null }),
          }),
        }),
      }),
    } as never;

    const draft = await authorizeAction(
      "create_song_dna_draft",
      req({ "x-grok-playlist-control-secret": "grok-secret" }),
      fakeSb,
    );
    assertEquals(draft.ok, true);

    const approve = await authorizeAction(
      "approve_song_dna",
      req({ "x-grok-playlist-control-secret": "grok-secret" }),
      fakeSb,
    );
    assertEquals(approve.ok, false);

    const flags = await authorizeAction(
      "update_sync_gate_ops_flags",
      req({ "x-grok-playlist-control-secret": "grok-secret" }),
      fakeSb,
    );
    assertEquals(flags.ok, true);

    const recompute = await authorizeAction(
      "recompute_sync_eligibility",
      req({ "x-grok-playlist-control-secret": "grok-secret" }),
      fakeSb,
    );
    assertEquals(recompute.ok, true);

    const finalize = await authorizeAction(
      "finalize_split_sheet",
      req({ "x-grok-playlist-control-secret": "grok-secret" }),
      fakeSb,
    );
    assertEquals(finalize.ok, false);

    const fendi: Actor = { kind: "user", userId: "fendi-exact-id", isAdmin: true };
    assertEquals(resolveOpsActor(fendi, null).kind, "fendi");
    assert(can(resolveOpsActor(fendi, null), "approve_song_dna"));
    assert(can(resolveOpsActor(fendi, null), "finalize_split_sheet"));
    assertFalse(can(grok, "approve_sync_eligibility"));
  });
});
