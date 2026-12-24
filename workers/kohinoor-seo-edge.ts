/**
 * Kohinoor Group Pune — Cloudflare Edge Google SEO & AI Fetcher Worker
 * - 301 Canonicalization (www -> apex, legacy/short slugs -> SEO .html entity URLs)
 * - Googlebot, Bingbot, ChatGPT/OAI, Claude, Perplexity & Gemini telemetry logging
 * - Edge X-Robots-Tag, Link autodiscovery & security header hardening
 */

interface FetcherAssetBinding {
  fetch(request: Request): Promise<Response>;
}

export interface Env {
  ASSETS?: FetcherAssetBinding;
}

const CANONICAL_ORIGIN = "https://kohinoor.group";

const LEGACY_SLUG_REDIRECTS: Record<string, string> = {
  satori: "kohinoor-satori-new-baner-mahalunge-pune",
  "satori-by-kohinoor": "kohinoor-satori-new-baner-mahalunge-pune",
  avantara: "kohinoor-avantara-downtown-wakad-pune",
  "kohinoor-avantara": "kohinoor-avantara-downtown-wakad-pune",
  "central-park": "kohinoor-central-park-hinjewadi-phase-2-pune",
  "kohinoor-central-park": "kohinoor-central-park-hinjewadi-phase-2-pune",
  kaleido: "kohinoor-kaleido-new-kharadi-pune",
  "kohinoor-kaleido-phase-2": "kohinoor-kaleido-new-kharadi-pune",
  riverdale: "kohinoor-riverdale-kharadi-riverside-pune",
  "kohinoor-riverdale": "kohinoor-riverdale-kharadi-riverside-pune",
  famville: "kohinoor-famville-hinjewadi-phase-2-pune",
  "kohinoor-famville": "kohinoor-famville-hinjewadi-phase-2-pune",
  "uptown-avenue": "kohinoor-uptown-avenue-punawale-pune",
  "kohinoor-boulevard-towers---uptown-avenue": "kohinoor-uptown-avenue-punawale-pune",
  "courtyard-one": "kohinoor-courtyard-one-wakad-pune",
  "kohinoor-courtyard-one-wakad": "kohinoor-courtyard-one-wakad-pune",
  "royale-towers": "kohinoor-royale-towers-hinjewadi-pune",
  "kohinoor-royale-towers": "kohinoor-royale-towers-hinjewadi-pune",
  "regalia-towers": "kohinoor-regalia-towers-wakad-pune",
  woodshire: "kohinoor-woodshire-bhugaon-bavdhan-pune",
  "kohinoor-woodshire": "kohinoor-woodshire-bhugaon-bavdhan-pune",
  "viva-city": "kohinoor-viva-city-dhanori-pune",
  "kohinoor-viva-city": "kohinoor-viva-city-dhanori-pune",
  "viva-pixel": "kohinoor-viva-pixel-dhanori-pune",
  "kohinoor-viva-pixel---phase-i": "kohinoor-viva-pixel-dhanori-pune",
  "abhimaan-homes": "kohinoor-abhimaan-homes-talegaon-pune",
  "kohinoor-abhimaan-homes": "kohinoor-abhimaan-homes-talegaon-pune",
  "kbt-baner": "kohinoor-business-tower-baner-pune",
  "kohinoor-business-tower---baner": "kohinoor-business-tower-baner-pune",
  "kbt-kp-annexe": "kohinoor-business-tower-kp-annexe-pune",
  "kohinoor-business-tower": "kohinoor-business-tower-kp-annexe-pune",
  "world-towers-pimpri": "kohinoor-world-towers-pimpri-pcmc-pune",
  "kohinoor-world-tower": "kohinoor-world-towers-pimpri-pcmc-pune",
  "world-towers-kp-annexe": "kohinoor-world-towers-kp-annexe-pune",
  "kohinoor-world-tower-phase-2": "kohinoor-world-towers-kp-annexe-pune",
};

const BOT_PATTERN =
  /(Googlebot|Google-Extended|Bingbot|OAI-SearchBot|ChatGPT-User|GPTBot|ClaudeBot|PerplexityBot|Applebot)/i;

const kohinoorSeoEdgeWorker = {
  async fetch(
    request: Request,
    env: Env,
    ctx: { waitUntil(promise: Promise<unknown>): void }
  ): Promise<Response> {
    const url = new URL(request.url);
    const ua = request.headers.get("user-agent") || "";

    // 1. Edge Health Check
    if (url.pathname === "/_edge-seo/health") {
      return Response.json({
        ok: true,
        service: "kohinoor-seo-edge",
        canonicalOrigin: CANONICAL_ORIGIN,
        timestamp: new Date().toISOString(),
      });
    }

    // 2. Canonicalize www.kohinoor.group & *.pages.dev -> custom domain https://kohinoor.group (301)
    if (
      url.hostname === "www.kohinoor.group" ||
      url.hostname === "kohinoorgroup.pages.dev"
    ) {
      const target = new URL(url.pathname + url.search, CANONICAL_ORIGIN);
      return Response.redirect(target.toString(), 301);
    }

    // 3. Canonicalize legacy /residential-projects/*, /commercial-project/*, or short slugs -> SEO .html entity URL (301)
    const projectMatch = url.pathname.match(
      /^\/(?:projects|residential-projects|commercial-project)\/([^/]+?)(?:\.html)?\/?$/i
    );
    if (projectMatch) {
      const rawSlug = projectMatch[1].toLowerCase();
      const mapped = LEGACY_SLUG_REDIRECTS[rawSlug];
      if (mapped) {
        const canonicalPath = `/projects/${mapped}.html`;
        if (url.pathname !== canonicalPath) {
          return Response.redirect(`${CANONICAL_ORIGIN}${canonicalPath}`, 301);
        }
      }
    }

    // 4. Structured telemetry for Googlebot & AI Search Fetchers
    const botMatch = ua.match(BOT_PATTERN);
    if (botMatch) {
      ctx.waitUntil(
        Promise.resolve().then(() => {
          console.log(
            JSON.stringify({
              event: "crawler_visit",
              bot: botMatch[1],
              path: url.pathname,
              method: request.method,
            })
          );
        })
      );
    }

    // 5. Forward to origin / static assets and harden response headers
    const originResponse = env.ASSETS
      ? await env.ASSETS.fetch(request)
      : await fetch(request);

    const headers = new Headers(originResponse.headers);
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("X-Frame-Options", "SAMEORIGIN");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set("X-Kohinoor-Edge", "google-seo-hardened");

    if (url.pathname.startsWith("/api/")) {
      headers.set("X-Robots-Tag", "noindex, nofollow");
    } else {
      headers.set(
        "X-Robots-Tag",
        "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
      );
      if (url.pathname === "/" || url.pathname.endsWith(".html")) {
        const canonicalHref = `${CANONICAL_ORIGIN}${url.pathname}`;
        headers.append("Link", `<${canonicalHref}>; rel="canonical"`);
        headers.append(
          "Link",
          `<${CANONICAL_ORIGIN}/feed.xml>; rel="alternate"; type="application/rss+xml"`
        );
        headers.append(
          "Link",
          `<${CANONICAL_ORIGIN}/feed.json>; rel="alternate"; type="application/feed+json"`
        );
        headers.append(
          "Link",
          `<${CANONICAL_ORIGIN}/llms.txt>; rel="alternate"; type="text/plain"`
        );
        headers.append(
          "Link",
          `<${CANONICAL_ORIGIN}/sitemap.xml>; rel="sitemap"; type="application/xml"`
        );
      }
    }

    return new Response(originResponse.body, {
      status: originResponse.status,
      statusText: originResponse.statusText,
      headers,
    });
  },
};

export default kohinoorSeoEdgeWorker;
