# Grok discovery lane — control-center-api

Grok submits playlist candidates and sync research through `control-center-api`.
The static secret `GROK_PLAYLIST_CONTROL_SECRET` authenticates the caller as
`grok_playlist_control`. Discovery rows are stored as `grok_discovery`. They are
never relabeled as `claude_playlist_discovery` or `claude_sync_discovery`.

Claude's MCP connectors (`mcp-playlist-discovery`, `mcp-sync-discovery`) are
unchanged and still record their own identities.

`grok_discovery` cannot approve, send, edit Song DNA, change the sync allowlist,
or operate a daily station. Review and send stay on `grok_playlist_control`.

## Auth

`POST /functions/v1/control-center-api`

Header: `x-grok-playlist-control-secret: <GROK_PLAYLIST_CONTROL_SECRET>`

Body: `{ "action": "<name>", ...args }`

`discovered_by`, `generated_by`, and `actor_kind` in the body are ignored.
Playlist tools reject them as unexpected fields (`400 invalid_args`).

## Playlist actions

Same handlers as the playlist MCP: `submitPlaylistCandidates` and
`createPlaylistDraftInventory`. At most 50 candidates or ids per call.
Catalog dedupe, the 90-day per-curator cooldown (every channel, both songs),
lane/DNA checks, blocked-operator refusal, frozen-route and other route
checks, and route-only email refusal all still run. Inventory is promoted to
`AWAITING_GROK_REVIEW` in the same call. `override_category_check` is refused.

### `get_playlist_discovery_work`

Request:

```json
{ "action": "get_playlist_discovery_work", "reverify_offset": 0, "reverify_limit": 25 }
```

`reverify_offset` and `reverify_limit` are optional (`0..10000`, `1..100`).

Response `200`:

```json
{
  "ok": true,
  "actor": "grok_discovery",
  "tracks": [{
    "track_id": "",
    "title": "",
    "approved_song_dna_version_id": "",
    "allowed_lanes": [],
    "excluded_lanes": [],
    "approved_pitch_descriptors": [],
    "primary_genre": ""
  }],
  "discovery_profiles": [],
  "daily_target": {},
  "per_song_funnel": {},
  "manually_verified_supply": {}
}
```

Song DNA for one version is also available on the existing actions
`list_song_dna` (`{ "track_id"?: "" }` → `{ "ok": true, "rows": [] }`) and
`get_song_dna` (`{ "song_dna_version_id": "" }` → `{ "ok": true, "version": {} }`).
Sync planning uses the existing `get_sync_discovery_work` (`{}` → the allowlisted
tracks, approved DNA, and server eligibility). Those three reads stay on the
authenticated Grok identity. They do not write.

### `submit_playlist_candidates`

Request:

```json
{
  "action": "submit_playlist_candidates",
  "track_id": "",
  "song_dna_version_id": "",
  "candidates": [{
    "playlist_id": "",
    "spotify_playlist_id": "",
    "playlist_url": "",
    "source_url": "",
    "playlist_name": "",
    "name": "",
    "lane": "",
    "source_evidence": "",
    "evidence": "",
    "submission_channel": "email",
    "curator_email": "",
    "form_url": "",
    "ig_curator_account": "",
    "curator_name": "",
    "follower_count": 0,
    "submission_terms": "free",
    "login_required": false
  }]
}
```

`track_id` and `candidates` (1–50) are required. `song_dna_version_id` is
optional and must be the current approved id. `submission_channel` is
`email`, `web_form`, or `instagram_dm`. `submission_terms` is `free`, `paid`,
`tip_appreciated`, or `unknown`; omit it when the source does not say.
Pass `curator_name`, `follower_count`, and `login_required` only when read
off the source.

Response `200`:

```json
{
  "ok": true,
  "track_id": "",
  "song_dna_version_id": "",
  "candidates_submitted_for_verification": 1,
  "accepted_count": 0,
  "verified_eligible_count": 0,
  "accepted_unverified_count": 0,
  "duplicate_count": 0,
  "rejected_count": 0,
  "deferred_count": 0,
  "verified_eligible": [],
  "accepted_unverified": [],
  "existing_targets": [],
  "eligible_existing_playlist_ids": [],
  "duplicates": [],
  "rejected": [],
  "deferred": [],
  "discovered_by": "grok_discovery"
}
```

`deferred` entries with `policy_deferred` / `cooldown_conflict` are the 90-day
cooldown. `rejected` entries with `blocked_operator` were not stored.
`candidates_submitted_for_verification` is intake, not a pitch submission.

### `create_playlist_draft_inventory`

Request: `track_id` plus `accepted_candidate_ids` or `playlist_ids` (1–50).
Optional `song_dna_version_id`.

```json
{
  "action": "create_playlist_draft_inventory",
  "track_id": "",
  "accepted_candidate_ids": [""]
}
```

Response `200`:

```json
{
  "ok": true,
  "batch_id": "",
  "track_id": "",
  "song_dna_version_id": "",
  "draft_status": "pending",
  "approved": false,
  "sent": false,
  "discovered_by": "grok_discovery",
  "drafted_by": "grok_discovery",
  "queue_state": "AWAITING_GROK_REVIEW",
  "email_drafts": [],
  "ig_dm_drafts": [],
  "manual_packets": [],
  "reused_pairs": [],
  "policy_deferred": [],
  "prior_structural_rejections": [],
  "blocked_operators": [],
  "route_only_email": []
}
```

Only `verified_eligible` ids are drafted. Email and Instagram copy is composed
on the server from approved Song DNA. `generated_by` on those drafts is
`grok_discovery`.

### `get_own_playlist_batches`

Request: optional `limit` (1–100). Response `200`: `{ "ok": true, "rows": [], "scoped_to": "grok_discovery" }`.
Rows are batches this identity discovered, each with `batch_status`.

### `get_batch_candidates`

Request: `{ "action": "get_batch_candidates", "batch_id": "" }`.

Response `200`: `{ "ok": true, "batch": {}, "batch_status": {}, "candidate_count": 0, "candidates": [], "scoped_to": "grok_discovery" }`.
A batch discovered by Claude is `404` / `batch_not_found`. No pitch copy.

### `advance_playlist_batches`

Request: `{ "action": "advance_playlist_batches", "batch_ids": [""] }` (1–100).

Moves this identity's `CLAUDE_BATCH_READY` or `CLAUDE_PLAYLIST_COMPLETE` playlist
batches to `AWAITING_GROK_REVIEW`. No other state can be chosen.

Response `200`: `{ "ok": true, "target_state": "AWAITING_GROK_REVIEW", "advanced": [], "advanced_count": 0, "skipped": [], "failed": [], "scoped_to": "grok_discovery" }`.

## Sync actions

Sync writes go through the same functions as the sync MCP. The song allowlist
still decides which tracks are in scope. Grok must send a `track_id` or
`associated_track_id` on target and opportunity writes (`422 sync_track_required`
when it is missing) so that allowlist runs. A track off the allowlist is
`422 sync_song_not_allowlisted`. Positive submission fees are `422 sync_positive_fee`.
`set_sync_operating_scope` stays Fendi-only.

The names below are the new aliases. The existing control-center names
`research_sync_targets`, `verify_sync_targets`, `create_sync_target`,
`create_sync_opportunity`, `draft_sync_pitch`, `submit_sync_research`, and
`advance_sync_batch` do the same write when called with the Grok secret, and
they also record `grok_discovery`. Calling those functions as the review
identity directly is refused (`403 discovery_identity_required`).

### `submit_sync_targets`

Request: `{ "action": "submit_sync_targets", "targets": [{ "role_category": "music_supervisor", "company_name": "", "official_url": "", "verified_contact_path": "", "source_evidence": "", "track_id": "" }] }`.

`role_category` is one of `music_supervisor`, `music_coordinator`, `sync_agent`,
`licensing_agency`, `production_music_library`, `advertising_brand_music_director`,
`film_television_production`, `trailer_game_music`, `artist_manager_sync_relevant`.

Response `200`: `{ "ok": true, "created": 0, "collapsed": 0, "rows": [] }`.
Each new row has `discovered_by: "grok_discovery"`.

`research_sync_targets` takes the same `targets` array. `create_sync_target`
takes one target object instead of the array.

### `submit_sync_opportunities`

Request: `{ "action": "submit_sync_opportunities", "opportunities": [{ "opportunity_type": "agency_introduction", "project_brief": "", "source_url": "", "source_evidence": "", "track_id": "", "deadline": "" }] }`.

`active_brief` requires `deadline`. Response `200`: `{ "ok": true, "created": 0, "rows": [] }`.

`create_sync_opportunity` takes one opportunity object.

### `create_sync_drafts`

Request: `{ "action": "create_sync_drafts", "drafts": [{ "opportunity_id": "", "track_id": "", "body": "" }] }`.

Response `200`:

```json
{
  "ok": true,
  "drafts": 0,
  "blocked": 0,
  "rows": [],
  "blocked_rows": [],
  "sent": false,
  "approved": false,
  "discovered_by": "grok_discovery"
}
```

Drafts stay pending. `draft_sync_pitch` creates one draft.

### `verify_sync_contacts`

Request: `{ "action": "verify_sync_contacts", "ids": [""] }` or `{ "id": "" }`.

Response `200`: `{ "ok": true, "verified": 0, "rejected": 0, "rows": [], "rejected_rows": [], "false_verify": false }`.
Another actor's target is `not_own_record`. `verify_sync_targets` is the same call.

### `advance_sync_batch`

Existing action, now open to the Grok secret and stamped `grok_discovery`.

Request:

```json
{
  "action": "advance_sync_batch",
  "track_id": "",
  "business_date_ct": "",
  "target_ids": [],
  "opportunity_ids": [],
  "draft_ids": [],
  "verified_count": 0,
  "source_evidence_summary": "",
  "shortfalls": [],
  "notes": ""
}
```

Response `200` includes the inserted batch. `queue_state` is `AWAITING_GROK_REVIEW`.
`discovered_by` is `grok_discovery`.

### `get_own_sync_batches`

Request: optional `limit`. Response `200`: `{ "ok": true, "rows": [], "scoped": true }`.
Only `grok_discovery` batches. `read_own_sync_batches` remains the unscoped review read.

## Deploy

No migration. `discovered_by` is already free text.

After this change is on `main`, redeploy **`control-center-api`** in Lovable →
Edge Functions (Cloud). Do not run `supabase functions deploy`. A GitHub push
does not update the live function. The two MCP functions do not need a redeploy
for Grok's new actions; a later redeploy of them stays compatible with Claude.
