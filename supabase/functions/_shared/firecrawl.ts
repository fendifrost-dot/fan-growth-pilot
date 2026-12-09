// Firecrawl API v2. (v1 is retired by Firecrawl on 2026-12-10.)
const FIRECRAWL_SCRAPE_URL = "https://api.firecrawl.dev/v2/scrape";
const FIRECRAWL_SEARCH_URL = "https://api.firecrawl.dev/v2/search";

/** A v2 `formats` entry: a plain name, or an object such as `{ type: "json", schema }`. */
type FirecrawlFormat = string | Record<string, unknown>;

export type FirecrawlScrapeResult = {
  markdown: string;
  html: string;
  /** Unprocessed page HTML (includes <script> tags). Populated only when the
   * caller requests the "rawHtml" format — needed to read server-rendered JSON
   * blobs (e.g. Spotify embed `__NEXT_DATA__`) that the cleaned `html` strips. */
  rawHtml: string;
  extract: Record<string, unknown> | null;
};

export type FirecrawlResponse = { data: FirecrawlScrapeResult };

/**
 * Hard ceiling for a single Firecrawl request. Without this, a stalled scrape
 * blocks indefinitely — and because the discovery loop in playlist-research only
 * checks its deadline *between* iterations, one hung fetch silently blows past the
 * ~55s edge-function wall and the function times out (returning the stale set).
 */
const DEFAULT_SCRAPE_TIMEOUT_MS = 12_000;

/**
 * Build the v2 `/scrape` request body.
 *
 * v2 differences from v1 handled here:
 *  - Structured extraction is a format object, `{ type: "json", schema }`, not the
 *    v1 `"extract"` format plus a top-level `extract: { schema }` key. The result
 *    comes back under `data.json`.
 *  - v2 serves a cached copy of the page by default. `maxAge: 0` keeps the v1
 *    behaviour of scraping the live page every time.
 */
export function buildScrapeBody(
  url: string,
  opts?: { schema?: Record<string, unknown>; formats?: string[]; waitFor?: number },
): Record<string, unknown> {
  const requested: string[] = opts?.formats ??
    (opts?.schema ? ["json", "markdown"] : ["markdown"]);

  const formats: FirecrawlFormat[] = [];
  for (const f of requested) {
    // "extract" is the v1 name of the structured format; "json" is the v2 name.
    if (f === "extract" || f === "json") {
      if (opts?.schema) formats.push({ type: "json", schema: opts.schema });
      continue;
    }
    formats.push(f);
  }
  if (opts?.schema && !formats.some((f) => typeof f !== "string")) {
    formats.unshift({ type: "json", schema: opts.schema });
  }
  if (formats.length === 0) formats.push("markdown");

  return {
    url,
    formats,
    onlyMainContent: false,
    waitFor: opts?.waitFor ?? 1500,
    maxAge: 0,
  };
}

/** Read a v2 `/scrape` response body into the shape callers use. */
export function parseScrapeResponse(json: unknown): FirecrawlScrapeResult {
  type Doc = {
    markdown?: string;
    html?: string;
    rawHtml?: string;
    json?: unknown;
    extract?: unknown;
  };
  const data = ((json as { data?: Doc } | null)?.data ?? json ?? {}) as Doc;
  // v2 returns structured data under `json`; `extract` was the v1 key.
  const structured = data.json ?? data.extract;
  return {
    markdown: data.markdown ?? "",
    html: data.html ?? "",
    rawHtml: data.rawHtml ?? "",
    extract: structured && typeof structured === "object"
      ? (structured as Record<string, unknown>)
      : null,
  };
}

/** Read a v2 `/search` response body. v2 groups results by source: `data.web`. */
export function parseSearchResponse(json: unknown): FirecrawlSearchHit[] {
  const raw = (json as { data?: unknown } | null)?.data ?? json;
  const list = Array.isArray(raw) ? raw : (raw as { web?: unknown } | null)?.web;
  if (!Array.isArray(list)) return [];

  return list
    .map((item) => {
      const o = (item ?? {}) as Record<string, unknown>;
      const url = String(o.url ?? o.link ?? "").trim();
      if (!url) return null;
      return {
        url,
        title: o.title ? String(o.title) : undefined,
        description: o.description ? String(o.description) : undefined,
      };
    })
    .filter((h): h is NonNullable<typeof h> => h !== null);
}

export async function firecrawlScrape(
  url: string,
  opts?: {
    schema?: Record<string, unknown>;
    formats?: string[];
    waitFor?: number;
    timeoutMs?: number;
  },
): Promise<FirecrawlScrapeResult> {
  const key = Deno.env.get("FIRECRAWL_API_KEY");
  if (!key) throw new Error("FIRECRAWL_API_KEY not set");

  const body = buildScrapeBody(url, opts);

  const timeoutMs = opts?.timeoutMs ?? DEFAULT_SCRAPE_TIMEOUT_MS;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  let res: Response;
  try {
    res = await fetch(FIRECRAWL_SCRAPE_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: ctrl.signal,
    });
  } catch (e) {
    if (ctrl.signal.aborted) {
      throw new Error(`Firecrawl timeout after ${timeoutMs}ms: ${url}`);
    }
    throw e;
  } finally {
    clearTimeout(timer);
  }

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = (json as { error?: string }).error ?? res.status;
    throw new Error(`Firecrawl ${res.status}: ${String(err).slice(0, 200)}`);
  }

  return parseScrapeResponse(json);
}

/** Alias for enrichment callers expecting `{ data: { markdown, html } }`. */
export async function firecrawl(
  url: string,
  opts?: { schema?: Record<string, unknown>; formats?: string[]; waitFor?: number },
): Promise<FirecrawlResponse> {
  const data = await firecrawlScrape(url, opts);
  return { data };
}

export async function firecrawlMarkdown(url: string, waitFor = 1500): Promise<string> {
  const { markdown } = await firecrawlScrape(url, { waitFor });
  return markdown;
}

export type FirecrawlSearchHit = {
  url: string;
  title?: string;
  description?: string;
};

/** Web search for curator contact hints (Linktree, IG) when Spotify profile is empty. */
export async function firecrawlSearch(query: string, limit = 5): Promise<FirecrawlSearchHit[]> {
  const key = Deno.env.get("FIRECRAWL_API_KEY");
  if (!key) throw new Error("FIRECRAWL_API_KEY not set");

  const res = await fetch(FIRECRAWL_SEARCH_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, limit }),
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = (json as { error?: string }).error ?? res.status;
    throw new Error(`Firecrawl search ${res.status}: ${String(err).slice(0, 200)}`);
  }

  return parseSearchResponse(json);
}
