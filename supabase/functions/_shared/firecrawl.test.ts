import { assertEquals } from "https://deno.land/std@0.224.0/assert/mod.ts";
import {
  buildScrapeBody,
  firecrawlScrape,
  firecrawlSearch,
  parseScrapeResponse,
  parseSearchResponse,
} from "./firecrawl.ts";

const SCHEMA = { type: "object", properties: { playlists: { type: "array" } } };

Deno.test("scrape body: plain markdown scrape asks for a live page", () => {
  assertEquals(buildScrapeBody("https://example.com", { waitFor: 2000 }), {
    url: "https://example.com",
    formats: ["markdown"],
    onlyMainContent: false,
    waitFor: 2000,
    maxAge: 0,
  });
});

Deno.test("scrape body: a schema becomes a v2 json format object, with no v1 extract key", () => {
  const body = buildScrapeBody("https://example.com", { schema: SCHEMA });
  assertEquals(body.formats, [{ type: "json", schema: SCHEMA }, "markdown"]);
  assertEquals("extract" in body, false);
});

Deno.test("scrape body: caller formats pass through; the v1 'extract' name is translated", () => {
  assertEquals(
    buildScrapeBody("https://example.com", { formats: ["rawHtml", "html"] }).formats,
    ["rawHtml", "html"],
  );
  assertEquals(
    buildScrapeBody("https://example.com", { schema: SCHEMA, formats: ["extract", "html"] }).formats,
    [{ type: "json", schema: SCHEMA }, "html"],
  );
  assertEquals(
    buildScrapeBody("https://example.com", { schema: SCHEMA, formats: ["html"] }).formats,
    [{ type: "json", schema: SCHEMA }, "html"],
  );
  // "extract" without a schema would be rejected by v2; fall back to markdown.
  assertEquals(buildScrapeBody("https://example.com", { formats: ["extract"] }).formats, ["markdown"]);
});

Deno.test("scrape response: v2 data.json is returned as extract", () => {
  const out = parseScrapeResponse({
    success: true,
    data: { markdown: "# hi", html: "<h1>hi</h1>", rawHtml: "<html/>", json: { playlists: [1] } },
  });
  assertEquals(out, {
    markdown: "# hi",
    html: "<h1>hi</h1>",
    rawHtml: "<html/>",
    extract: { playlists: [1] },
  });
  assertEquals(parseScrapeResponse({ success: true, data: { markdown: "x" } }).extract, null);
  assertEquals(parseScrapeResponse({}).markdown, "");
});

Deno.test("search response: v2 data.web is read; a bare array still works", () => {
  const web = [
    { url: "https://open.spotify.com/playlist/abc", title: "T", description: "D", position: 1 },
    { title: "no url" },
  ];
  const expected = [{ url: "https://open.spotify.com/playlist/abc", title: "T", description: "D" }];
  assertEquals(parseSearchResponse({ success: true, data: { web, news: [], images: [] } }), expected);
  assertEquals(parseSearchResponse({ success: true, data: web }), expected);
  assertEquals(parseSearchResponse({ success: true, data: {} }), []);
});

Deno.test("requests go to the v2 endpoints", async () => {
  const realFetch = globalThis.fetch;
  const hadKey = Deno.env.get("FIRECRAWL_API_KEY");
  Deno.env.set("FIRECRAWL_API_KEY", "test-key");
  const calls: { url: string; body: Record<string, unknown> }[] = [];
  globalThis.fetch = ((input: string | URL | Request, init?: RequestInit) => {
    const url = String(input);
    calls.push({ url, body: JSON.parse(String(init?.body ?? "{}")) });
    const payload = url.endsWith("/search")
      ? { success: true, data: { web: [{ url: "https://a.example" }] } }
      : { success: true, data: { markdown: "md", json: { ok: true } } };
    return Promise.resolve(new Response(JSON.stringify(payload), { status: 200 }));
  }) as typeof fetch;
  try {
    const scraped = await firecrawlScrape("https://example.com", { schema: SCHEMA });
    const hits = await firecrawlSearch("deep house playlist", 3);
    assertEquals(scraped.extract, { ok: true });
    assertEquals(hits, [{ url: "https://a.example", title: undefined, description: undefined }]);
    assertEquals(calls[0].url, "https://api.firecrawl.dev/v2/scrape");
    assertEquals(calls[1].url, "https://api.firecrawl.dev/v2/search");
    assertEquals(calls[1].body, { query: "deep house playlist", limit: 3 });
  } finally {
    globalThis.fetch = realFetch;
    if (hadKey === undefined) Deno.env.delete("FIRECRAWL_API_KEY");
    else Deno.env.set("FIRECRAWL_API_KEY", hadKey);
  }
});
