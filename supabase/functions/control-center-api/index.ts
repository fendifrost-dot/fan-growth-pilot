import { createClient, SupabaseClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';
import { isPlaylistAgentAction, runPlaylistAgentAction } from '../_shared/playlist-agent-run.ts';
import { isRadioAction, runRadioAction } from '../_shared/radio-outreach.ts';
import { isFanEngagementAction, runFanEngagementAction } from '../_shared/fan-engagement-run.ts';
import { isPitchCampaignAction, runPitchCampaignAction } from '../_shared/pitch-campaigns.ts';
import { isSyncRegisterAction, runSyncRegisterAction } from '../_shared/sync-registers.ts';
import { isSongDnaAction, runSongDnaAction } from '../_shared/song-dna.ts';
import {
  authorizeAction,
  PUBLIC_ACTION_ALLOWLIST,
  type Actor,
} from '../_shared/outreach-auth.ts';
import {
  isClaudeCredential,
  isClaudePlaylistDiscoveryCredential,
  isGrokCredential,
  isHubServiceCredential,
  isMuseIgReceiptCredential,
  secretsEqual,
} from '../_shared/ops-actors.ts';
import { buildCutoverReadinessReport } from '../_shared/outreach-decision.ts';
import { isLyricDecoderAction, runLyricDecoderAction } from '../_shared/lyric-decoder.ts';
import { isDailyOpsAction, runDailyOpsAction } from '../_shared/daily-ops.ts';
import { isHandoffAction, runHandoffAction } from '../_shared/handoff-queues.ts';
import { isMultichannelAction, runMultichannelAction } from '../_shared/multichannel-path.ts';
import { isSyncResearchAction, runSyncResearchAction } from '../_shared/sync-research.ts';
import { isGrokDiscoveryAction, runGrokDiscoveryAction } from '../_shared/grok-discovery.ts';
import { isSyncControlAction, runSyncControlAction } from '../_shared/sync-control.ts';
import { isSyncGateAction, runSyncGateAction } from '../_shared/sync-gate.ts';
import { isSplitSheetAction, runSplitSheetAction } from '../_shared/split-sheets.ts';
import {
  isSplitSheetDeliveryAction,
  runSplitSheetDeliveryAction,
} from '../_shared/split-sheet-delivery.ts';
import { buildDiscoveryCapacityPlan } from '../_shared/discovery-capacity.ts';
import { buildPlaylistDiscoveryHeadroom } from '../_shared/playlist-funnel.ts';
import { isClaudeSyncDiscoveryCredential } from '../_shared/ops-actors.ts';
import { isYouTubeShareAction, runYouTubeShareAction } from '../_shared/youtube-shares.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type, x-api-key, x-fanfuel-hub-key, x-outreach-scheduler-secret, x-grok-playlist-control-secret, x-grok-agent-secret, x-claude-agent-secret, x-claude-agent-key, x-claude-playlist-discovery-secret, x-agh-playlist-discovery-secret, x-claude-sync-discovery-secret, x-agh-sync-discovery-secret, x-muse-ig-receipt-secret, x-agh-agent, x-ops-agent',
};

const PLATFORM_STAT_IDENTIFIERS = [
  'spotify_artist_stats',
  'instagram_stats',
  'facebook_stats',
  'x_stats',
  'shazam_stats',
  'chartmetric_overview',
  'youtube_channel_stats',
  'youtube_chartmetric_stats',
  'soundcloud_user_stats',
  'tiktok_stats',
  'pandora_stats',
];

type HubGateResult =
  | { ok: true; via: 'hub_key' | 'no_key_presented' }
  | { ok: false; reason: string };

/**
 * Hub-key gate (fail-closed):
 * - Missing FANFUEL_HUB_KEY means a presented x-api-key can NEVER authenticate as hub.
 * - Dedicated Claude/Grok secrets may still pass when presented (via dedicated headers
 *   or as x-api-key matching those secrets) — identity is resolved later.
 * - Wrong/arbitrary keys are rejected.
 * - No key presented is allowed through to authorizeAction (public allowlist / JWT / secrets).
 */
function gateHubKey(req: Request): HubGateResult {
  const xApiKey = (req.headers.get('x-api-key') || req.headers.get('x-fanfuel-hub-key') || '').trim();
  if (!xApiKey) return { ok: true, via: 'no_key_presented' };
  if (
    isHubServiceCredential(req) ||
    isGrokCredential(req) ||
    isClaudeCredential(req) ||
    isClaudePlaylistDiscoveryCredential(req) ||
    isClaudeSyncDiscoveryCredential(req) ||
    isMuseIgReceiptCredential(req)
  ) {
    return { ok: true, via: 'hub_key' };
  }
  const hubKey = (Deno.env.get('FANFUEL_HUB_KEY') || '').trim();
  if (!hubKey) {
    return { ok: false, reason: 'FANFUEL_HUB_KEY not configured; presented x-api-key rejected' };
  }
  if (secretsEqual(xApiKey, hubKey)) {
    return { ok: true, via: 'hub_key' };
  }
  return { ok: false, reason: 'bad x-api-key' };
}

async function resolveArtistUserId(supabase: SupabaseClient): Promise<string> {
  const envId = (Deno.env.get('ARTIST_USER_ID') || '').trim();
  if (envId) return envId;

  const { data: profile, error } = await supabase.from('profiles').select('id').limit(1).single();
  if (error || !profile) throw new Error('No profile found');
  return profile.id;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const expectedKey = (Deno.env.get('FANFUEL_HUB_KEY') || '').trim();
    const hubGate = gateHubKey(req);
    if (!hubGate.ok) {
      console.warn('control-center-api hub gate rejected:', hubGate.reason);
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    );

    const body = await req.json().catch(() => ({}));
    const requestedAction = String(body.action ?? '');
    const action = requestedAction === 'list_pitch_logs' ? 'list_pitches' : requestedAction;

    // Central authorization — missing credentials cannot authorize protected
    // reads or any write. Unknown / legacy writes fail closed.
    // Public smart-link / catalog actions are explicit in PUBLIC_ACTION_ALLOWLIST.
    const authDecision = await authorizeAction(action, req, supabase);
    if (!authDecision.ok) {
      return new Response(JSON.stringify({ error: authDecision.error }), {
        status: authDecision.status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    if (
      authDecision.actor.kind === 'anonymous' &&
      !PUBLIC_ACTION_ALLOWLIST.has(action)
    ) {
      return new Response(JSON.stringify({ error: 'Authentication required' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    const actor: Actor = authDecision.actor;

    if (action === 'get_quota' || action === 'pipeline_health') {
      const { data, error } = action === 'get_quota'
        ? await supabase.rpc('agh_pipeline_quota', { p_track: body.track_id ?? null })
        : await supabase.rpc('agh_pipeline_health');
      return new Response(JSON.stringify({ ok: !error, version: '2026-09-30.2',
        ...(action === 'get_quota' ? { songs: data } : { database: data }), error: error?.message }),
        { status: error ? 503 : 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }
    if (isSongDnaAction(action)) {
      const result = await runSongDnaAction(action, body, supabase, actor, req);
      return new Response(JSON.stringify(result.data), {
        status: result.status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'outreach_cutover_readiness') {
      const report = await buildCutoverReadinessReport(supabase);
      return new Response(JSON.stringify({ ok: true, report }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (isLyricDecoderAction(action)) {
      const result = await runLyricDecoderAction(action, body);
      return new Response(JSON.stringify(result.data), {
        status: result.status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (isDailyOpsAction(action)) {
      const result = await runDailyOpsAction(action, body, supabase, actor, req);
      return new Response(JSON.stringify(result.data), {
        status: result.status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (isHandoffAction(action)) {
      const result = await runHandoffAction(action, body, supabase, actor, req);
      return new Response(JSON.stringify(result.data), {
        status: result.status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (isMultichannelAction(action)) {
      const result = await runMultichannelAction(action, body, supabase, actor, req);
      return new Response(JSON.stringify(result.data), {
        status: result.status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (isGrokDiscoveryAction(action)) {
      const result = await runGrokDiscoveryAction(action, body, supabase, actor, req);
      return new Response(JSON.stringify(result.data), {
        status: result.status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (isSyncResearchAction(action)) {
      const result = await runSyncResearchAction(action, body, supabase, actor, req);
      return new Response(JSON.stringify(result.data), {
        status: result.status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (isSyncControlAction(action)) {
      const result = await runSyncControlAction(action, body, supabase, actor, req);
      return new Response(JSON.stringify(result.data), {
        status: result.status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (isSyncGateAction(action)) {
      const result = await runSyncGateAction(action, body, supabase, actor, req);
      return new Response(JSON.stringify(result.data), {
        status: result.status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (isSplitSheetAction(action)) {
      const result = await runSplitSheetAction(action, body, supabase, actor, req);
      return new Response(JSON.stringify(result.data), {
        status: result.status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (isSplitSheetDeliveryAction(action)) {
      const result = await runSplitSheetDeliveryAction(action, body, supabase, actor, req);
      return new Response(JSON.stringify(result.data), {
        status: result.status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (isYouTubeShareAction(action)) {
      const result = await runYouTubeShareAction(action, body, supabase, authDecision.opsActor);
      return new Response(JSON.stringify(result.data), {
        status: result.status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'get_discovery_capacity_plan') {
      const songs = Number(body.active_pitching_songs ?? body.active_songs ?? 0) || 0;
      const plan = await buildDiscoveryCapacityPlan(supabase, songs);
      return new Response(JSON.stringify({ ok: true, plan }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'get_playlist_discovery_headroom') {
      const headroom = await buildPlaylistDiscoveryHeadroom(supabase);
      return new Response(JSON.stringify(headroom), {
        status: headroom.ok ? 200 : 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (isPlaylistAgentAction(action)) {
      const result = await runPlaylistAgentAction(
        action,
        body,
        supabase,
        expectedKey,
        actor,
        req,
      );
      return new Response(JSON.stringify(result.data), {
        status: result.status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (isRadioAction(action)) {
      const result = await runRadioAction(action, body, supabase, expectedKey);
      return new Response(JSON.stringify(result.data), {
        status: result.status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (isFanEngagementAction(action)) {
      const result = await runFanEngagementAction(action, body, supabase);
      return new Response(JSON.stringify(result.data), {
        status: result.status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (isPitchCampaignAction(action)) {
      const result = await runPitchCampaignAction(action, body, supabase, actor, req);
      return new Response(JSON.stringify(result.data), {
        status: result.status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (isSyncRegisterAction(action)) {
      const result = await runSyncRegisterAction(action, body, supabase);
      return new Response(JSON.stringify(result.data), {
        status: result.status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    switch (action) {
      case 'get_fan_stats':
        return jsonResponse(await getFanStats(supabase), corsHeaders);

      case 'get_leads':
        return jsonResponse(await getLeads(supabase), corsHeaders);

      case 'upsert_smart_link':
        return jsonResponse(await upsertSmartLink(supabase, body), corsHeaders);

      case 'get_momentum_alerts':
        return jsonResponse(await getMomentumAlerts(supabase), corsHeaders);

      case 'get_marketing_actions':
        return jsonResponse(await getMarketingActions(supabase), corsHeaders);

      case 'get_platform_metrics':
        return jsonResponse(await getPlatformMetrics(supabase), corsHeaders);

      // --- Apple Music radio/DJ growth ---
      case 'ingest_apple_spins':
        return jsonResponse(await ingestAppleSpins(supabase, body), corsHeaders);

      case 'get_radio_targets':
        return jsonResponse(await getRadioTargets(supabase), corsHeaders);

      case 'get_outreach_stats':
        return jsonResponse(await getOutreachStats(supabase), corsHeaders);

      default:
        return new Response(
          JSON.stringify({ error: `Unknown action: ${action}` }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
    }
  } catch (error) {
    console.error('control-center-api error:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});

function jsonResponse(data: unknown, headers: Record<string, string>) {
  return new Response(JSON.stringify(data), {
    status: 200,
    headers: { ...headers, 'Content-Type': 'application/json' },
  });
}

function forbidden(headers: Record<string, string>) {
  return new Response(JSON.stringify({ error: 'hub key required' }), {
    status: 403,
    headers: { ...headers, 'Content-Type': 'application/json' },
  });
}

// Monday (UTC) of the week containing d — the snapshot bucket key.
function mondayOf(d: Date): string {
  const dt = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const day = dt.getUTCDay(); // 0=Sun..6=Sat
  dt.setUTCDate(dt.getUTCDate() + (day === 0 ? -6 : 1 - day));
  return dt.toISOString().slice(0, 10);
}

/**
 * Ingest a weekly Apple Music for Artists radio-spins capture.
 * Body: {
 *   artist_id, captured_at?, snapshot_week?, period_start?, period_end?,
 *   plays: [{ song_id, song_name, station_id, call_sign, band, frequency,
 *             timezone, city, area, country, latitude, longitude, geo_id, spins }]
 * }
 * Upserts one row per (song_id, station_id, snapshot_week) into apple_station_plays,
 * then rolls station totals into radio_targets (warmth = already_playing) without
 * clobbering manual fields (contact_email, pitch_status, notes are not in the payload).
 */
async function ingestAppleSpins(
  supabase: SupabaseClient,
  body: any,
) {
  const artistId = String(body.artist_id || '').trim();
  const plays = Array.isArray(body.plays) ? body.plays : [];
  if (!artistId || plays.length === 0) {
    return { error: 'artist_id and non-empty plays[] required' };
  }

  const week = body.snapshot_week || mondayOf(new Date(body.captured_at || Date.now()));
  const periodStart = body.period_start ?? null;
  const periodEnd = body.period_end ?? null;

  const playRows = plays.map((p: any) => ({
    artist_id: artistId,
    song_id: String(p.song_id),
    song_name: p.song_name ?? null,
    station_id: String(p.station_id),
    station_call_sign: p.call_sign ?? null,
    band: p.band ?? null,
    frequency: p.frequency ?? null,
    timezone: p.timezone ?? null,
    city: p.city ?? null,
    area_name: p.area ?? null,
    country_code: p.country ?? null,
    latitude: p.latitude ?? null,
    longitude: p.longitude ?? null,
    geo_id: p.geo_id != null ? String(p.geo_id) : null,
    spins_total: Number(p.spins) || 0,
    period_start: periodStart,
    period_end: periodEnd,
    snapshot_week: week,
  }));

  const { error: upErr } = await supabase
    .from('apple_station_plays')
    .upsert(playRows, { onConflict: 'song_id,station_id,snapshot_week' });
  if (upErr) throw upErr;

  let citiesIngested = 0;
  const cities = Array.isArray(body.cities) ? body.cities : [];
  if (cities.length) {
    const cityRows = cities.map((c: Record<string, unknown>) => {
      const geoId = c.geo_id != null && String(c.geo_id).trim()
        ? String(c.geo_id)
        : `city:${String(c.city ?? 'unknown').toLowerCase()}:${String(c.country ?? c.country_code ?? 'xx')}`;
      return {
        artist_id: artistId,
        geo_id: geoId,
        city: (c.city as string) ?? null,
        area_name: (c.area as string) ?? (c.area_name as string) ?? null,
        country_code: (c.country as string) ?? (c.country_code as string) ?? null,
        latitude: c.latitude ?? null,
        longitude: c.longitude ?? null,
        spins_total: Number(c.spins) || 0,
        has_spins_data: true,
        snapshot_week: week,
        metadata: { source: 'amfa_kpi_city_breakout' },
      };
    }).filter((r: { spins_total?: number }) => (r.spins_total ?? 0) > 0);

    if (cityRows.length) {
      const { error: cErr } = await supabase
        .from('apple_city_spins')
        .upsert(cityRows, { onConflict: 'geo_id,snapshot_week' });
      if (cErr) throw cErr;
      citiesIngested = cityRows.length;
    }
  }

  // Roll up into radio_targets (one row per station for this capture).
  const byStation = new Map<string, any>();
  for (const p of plays) {
    const sid = String(p.station_id);
    let t = byStation.get(sid);
    if (!t) {
      t = {
        station_id: sid,
        station_call_sign: p.call_sign ?? sid,
        station_type: 'radio',
        city: p.city ?? null,
        area_name: p.area ?? null,
        country_code: p.country ?? null,
        timezone: p.timezone ?? null,
        total_spins: 0,
        songs_played: [] as any[],
        warmth: 'already_playing',
        updated_at: new Date().toISOString(),
      };
      byStation.set(sid, t);
    }
    t.total_spins += Number(p.spins) || 0;
    t.songs_played.push({
      song_id: String(p.song_id),
      song_name: p.song_name ?? null,
      spins: Number(p.spins) || 0,
    });
  }
  const targetRows = [...byStation.values()];

  const { error: tErr } = await supabase
    .from('radio_targets')
    .upsert(targetRows, { onConflict: 'station_id' });
  if (tErr) throw tErr;

  return {
    ok: true,
    snapshot_week: week,
    plays_ingested: playRows.length,
    cities_ingested: citiesIngested,
    stations_upserted: targetRows.length,
  };
}

async function getRadioTargets(supabase: SupabaseClient) {
  const { data, error } = await supabase
    .from('radio_targets')
    .select('*')
    .order('total_spins', { ascending: false })
    .limit(500);
  if (error) throw error;
  return { targets: data || [] };
}

async function getIgRosterCounts(
  supabase: SupabaseClient,
): Promise<{ mutual: number; total: number }> {
  const [{ count: mutual, error: e1 }, { count: total, error: e2 }] = await Promise.all([
    supabase.from('instagram_curator_roster').select('*', { count: 'exact', head: true }).eq('is_mutual', true),
    supabase.from('instagram_curator_roster').select('*', { count: 'exact', head: true }),
  ]);
  const err = e1 ?? e2;
  if (err && /does not exist|relation.*not found/i.test(err.message)) {
    return { mutual: 0, total: 0 };
  }
  if (err) throw err;
  return { mutual: mutual ?? 0, total: total ?? 0 };
}

/** Cross-channel counts for admin Send center. */
async function getOutreachStats(supabase: SupabaseClient) {
  const dayAgo = new Date(Date.now() - 86400000).toISOString();

  const [
    { count: fanEmailSubs },
    { count: fanTelegramSubs },
    { count: pendingDrafts },
    { count: playlistEmails24h },
    { count: radioStations },
    { count: radioWithEmail },
    { count: radioNotPitched },
    { count: igQueue },
    igRoster,
    { count: radioEmails24h },
  ] = await Promise.all([
    supabase.from('email_contacts').select('*', { count: 'exact', head: true }).eq('subscribed', true),
    supabase.from('telegram_subscribers').select('*', { count: 'exact', head: true }).eq('subscribed', true),
    supabase.from('outreach_drafts').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('pitch_log').select('*', { count: 'exact', head: true }).eq('method', 'email').eq('status', 'sent').gte('pitched_at', dayAgo),
    supabase.from('radio_targets').select('*', { count: 'exact', head: true }),
    supabase.from('radio_targets').select('*', { count: 'exact', head: true }).not('contact_email', 'is', null),
    supabase.from('radio_targets').select('*', { count: 'exact', head: true }).neq('pitch_status', 'pitched'),
    supabase.from('social_engagement_queue').select('*', { count: 'exact', head: true }).eq('platform', 'instagram').eq('status', 'pending'),
    getIgRosterCounts(supabase),
    supabase.from('radio_pitch_log').select('*', { count: 'exact', head: true }).eq('channel', 'email').eq('status', 'sent').gte('sent_at', dayAgo),
  ]);

  const { data: tgStats } = await supabase.from('telegram_inner_circle_stats').select('*').maybeSingle();

  return {
    fan_email_subscribers: fanEmailSubs ?? 0,
    fan_telegram_subscribers: fanTelegramSubs ?? 0,
    playlist_pending_drafts: pendingDrafts ?? 0,
    playlist_emails_24h: playlistEmails24h ?? 0,
    radio_stations: radioStations ?? 0,
    radio_with_email: radioWithEmail ?? 0,
    radio_ready_to_pitch: radioNotPitched ?? 0,
    radio_emails_24h: radioEmails24h ?? 0,
    instagram_dm_queue: igQueue ?? 0,
    ig_roster_mutual: igRoster.mutual,
    ig_roster_total: igRoster.total,
    telegram_stats: tgStats ?? null,
  };
}

async function getFanStats(supabase: SupabaseClient) {
  const userId = await resolveArtistUserId(supabase);

  // Lead counts (scoped via owning smart_link — lead.user_id is often null)
  const leadScope = 'id, smart_links!inner(user_id)';
  const { count: totalLeads } = await supabase
    .from('smart_link_leads')
    .select(leadScope, { count: 'exact', head: true })
    .eq('smart_links.user_id', userId);

  const { count: albumBuyers } = await supabase
    .from('smart_link_leads')
    .select(leadScope, { count: 'exact', head: true })
    .eq('smart_links.user_id', userId)
    .eq('album_purchased', true);

  const { count: merchConverted } = await supabase
    .from('smart_link_leads')
    .select(leadScope, { count: 'exact', head: true })
    .eq('smart_links.user_id', userId)
    .eq('converted', true);

  // Fan profile tiers
  const { data: fanProfiles } = await supabase
    .from('fan_profiles')
    .select('fan_tier')
    .eq('user_id', userId);

  const tiers = { casual: 0, engaged: 0, superfan: 0 };
  (fanProfiles || []).forEach((f: any) => {
    if (tiers[f.fan_tier as keyof typeof tiers] !== undefined) {
      tiers[f.fan_tier as keyof typeof tiers]++;
    }
  });

  // Platform follower totals from fan_data
  const { data: platformData } = await supabase
    .from('fan_data')
    .select('platform, total_interactions, total_streams, fan_identifier')
    .eq('user_id', userId)
    .in('fan_identifier', PLATFORM_STAT_IDENTIFIERS);

  const platforms: Record<string, any> = {};
  (platformData || []).forEach((p: any) => {
    platforms[p.platform] = {
      followers: p.total_interactions ?? 0,
      streams: p.total_streams ?? 0,
    };
  });

  return {
    total_leads: totalLeads ?? 0,
    album_buyers: albumBuyers ?? 0,
    merch_converted: merchConverted ?? 0,
    fan_tiers: tiers,
    platform_summary: platforms,
  };
}

async function getLeads(supabase: SupabaseClient) {
  const userId = await resolveArtistUserId(supabase);
  const { data, error } = await supabase
    .from('smart_link_leads')
    .select(`*, smart_links!inner (title, slug, user_id)`)
    .eq('smart_links.user_id', userId)
    .order('created_at', { ascending: false })
    .limit(200);

  if (error) throw error;

  const leads = data || [];
  const segments = {
    cold: leads.filter((l: any) => !l.converted && !l.album_purchased).length,
    album_only: leads.filter((l: any) => l.album_purchased && !l.converted).length,
    merch_only: leads.filter((l: any) => l.converted && !l.album_purchased).length,
    both: leads.filter((l: any) => l.converted && l.album_purchased).length,
    total: leads.length,
  };

  return { leads, segments };
}

/**
 * Upsert one or more smart_links rows (service-role — bypasses RLS).
 *
 * The daily-submissions job treats a smart link as a per-song prerequisite and
 * skips any song without one. This action lets an operator seed / refresh links
 * without a manual SQL migration. It writes the FLAT metadata shape the live
 * SmartLinkPage reads (metadata.spotify_url / artist_name / campaignName), the
 * same shape as fillingavoid / modestmandeluxe.
 *
 * Body: either a single link at top level, or { links: [ ... ] }. Per link:
 *   { slug (required), title, destination_url | spotify_url, artist_name,
 *     campaignName, theme_preset?, is_active?, user_id? }
 * Owner defaults to the existing catalogue owner (earliest smart_links row) so no
 * profile UUID has to be supplied. Idempotent on slug: existing metadata is
 * preserved and merged (so resolve-artwork DSP keys / artwork survive), then the
 * seed keys are re-applied.
 */
async function upsertSmartLink(
  supabase: SupabaseClient,
  body: any,
) {
  const links = Array.isArray(body?.links) ? body.links : [body];

  // Resolve a default owner once (earliest row), matching the migration.
  let defaultOwner: string | null = null;
  const needsOwner = links.some((l: any) => l && !l.user_id);
  if (needsOwner) {
    const { data: ownerRow, error: ownerErr } = await supabase
      .from('smart_links')
      .select('user_id')
      .order('created_at', { ascending: true })
      .limit(1)
      .maybeSingle();
    if (ownerErr) throw ownerErr;
    defaultOwner = (ownerRow as any)?.user_id ?? null;
  }

  const results: any[] = [];
  for (const link of links) {
    const slug = String(link?.slug ?? '').trim().toLowerCase();
    if (!slug) {
      results.push({ ok: false, error: 'slug required' });
      continue;
    }

    const spotifyUrl = String(link?.spotify_url ?? '').trim();
    const destinationUrl = String(link?.destination_url ?? spotifyUrl).trim();
    if (!destinationUrl) {
      results.push({ ok: false, slug, error: 'destination_url or spotify_url required' });
      continue;
    }

    const userId = String(link?.user_id ?? '').trim() || defaultOwner;
    if (!userId) {
      results.push({ ok: false, slug, error: 'no owner: pass user_id (smart_links is empty)' });
      continue;
    }

    // Merge onto any existing metadata so we don't drop resolved DSP keys / art.
    const { data: existing } = await supabase
      .from('smart_links')
      .select('metadata')
      .eq('slug', slug)
      .maybeSingle();
    const priorMeta = ((existing as any)?.metadata ?? {}) as Record<string, unknown>;

    const seedMeta: Record<string, unknown> = { ...priorMeta };
    if (spotifyUrl) seedMeta.spotify_url = spotifyUrl;
    if (link?.artist_name) seedMeta.artist_name = String(link.artist_name);
    if (link?.campaignName) seedMeta.campaignName = String(link.campaignName);

    const row: Record<string, unknown> = {
      user_id: userId,
      title: String(link?.title ?? slug),
      slug,
      destination_url: destinationUrl,
      theme_preset: String(link?.theme_preset ?? 'default'),
      is_active: link?.is_active === false ? false : true,
      metadata: seedMeta,
      updated_at: new Date().toISOString(),
    };

    const { data, error } = await supabase
      .from('smart_links')
      .upsert(row, { onConflict: 'slug' })
      .select('id, slug, title, destination_url, is_active, user_id, metadata')
      .single();
    if (error) {
      results.push({ ok: false, slug, error: error.message });
      continue;
    }
    results.push({ ok: true, slug, link: data });
  }

  return {
    ok: results.every((r) => r.ok),
    upserted: results.filter((r) => r.ok).length,
    results,
  };
}

async function getMomentumAlerts(supabase: SupabaseClient) {
  const userId = await resolveArtistUserId(supabase);
  const { data, error } = await supabase
    .from('momentum_events')
    .select('*')
    .eq('user_id', userId)
    .in('status', ['new', 'active'])
    .order('detected_at', { ascending: false })
    .limit(50);

  if (error) throw error;
  return { alerts: data || [] };
}

async function getMarketingActions(supabase: SupabaseClient) {
  const userId = await resolveArtistUserId(supabase);
  const { data, error } = await supabase
    .from('marketing_actions')
    .select('*')
    .eq('user_id', userId)
    .eq('status', 'pending')
    .order('created_at', { ascending: false })
    .limit(30);

  if (error) throw error;
  return { actions: data || [] };
}

async function getPlatformMetrics(supabase: SupabaseClient) {
  const userId = await resolveArtistUserId(supabase);
  const { data, error } = await supabase
    .from('fan_data')
    .select('*')
    .eq('user_id', userId)
    .in('fan_identifier', PLATFORM_STAT_IDENTIFIERS);

  if (error) throw error;

  const metrics: Record<string, {
    followers: number;
    streams: number;
    name: string | null;
    metadata: unknown;
    updated_at: string | null;
    fan_identifier: string | null;
  }> = {};

  for (const row of data || []) {
    const platform = row.platform as string;
    const existing = metrics[platform];
    const preferRow =
      !existing ||
      row.fan_identifier === 'youtube_channel_stats' ||
      (existing.fan_identifier === 'youtube_chartmetric_stats' && row.fan_identifier !== 'youtube_chartmetric_stats');

    if (!preferRow) continue;

    metrics[platform] = {
      followers: row.total_interactions ?? 0,
      streams: row.total_streams ?? 0,
      name: row.fan_name,
      metadata: row.metadata,
      updated_at: row.updated_at,
      fan_identifier: row.fan_identifier,
    };
  }

  // Also grab latest analytics snapshot
  const { data: snapshot } = await supabase
    .from('analytics_snapshots')
    .select('*')
    .eq('user_id', userId)
    .order('snapshot_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  return { platforms: metrics, latest_snapshot: snapshot };
}

