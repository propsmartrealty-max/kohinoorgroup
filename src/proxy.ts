import { NextRequest, NextResponse } from "next/server";

const CANONICAL_ORIGIN = "https://kohinoor.group";

const LEGACY_PROJECT_MAP: Record<string, string> = {
  satori: "kohinoor-satori-new-baner-mahalunge-pune",
  "satori-by-kohinoor": "kohinoor-satori-new-baner-mahalunge-pune",
  "kohinoor-satori": "kohinoor-satori-new-baner-mahalunge-pune",
  "kohinoor-satori-baner": "kohinoor-satori-new-baner-mahalunge-pune",
  avantara: "kohinoor-avantara-downtown-wakad-pune",
  "kohinoor-avantara": "kohinoor-avantara-downtown-wakad-pune",
  "kohinoor-avantara-wakad": "kohinoor-avantara-downtown-wakad-pune",
  "central-park": "kohinoor-central-park-hinjewadi-phase-2-pune",
  "kohinoor-central-park": "kohinoor-central-park-hinjewadi-phase-2-pune",
  "kohinoor-central-park-hinjewadi": "kohinoor-central-park-hinjewadi-phase-2-pune",
  "central-avenue": "kohinoor-central-park-hinjewadi-phase-2-pune",
  "kohinoor-central-avenue": "kohinoor-central-park-hinjewadi-phase-2-pune",
  kaleido: "kohinoor-kaleido-new-kharadi-pune",
  "kohinoor-kaleido": "kohinoor-kaleido-new-kharadi-pune",
  "kohinoor-kaleido-kharadi": "kohinoor-kaleido-new-kharadi-pune",
  "kohinoor-kaleido-phase-2": "kohinoor-kaleido-new-kharadi-pune",
  riverdale: "kohinoor-riverdale-kharadi-riverside-pune",
  "kohinoor-riverdale": "kohinoor-riverdale-kharadi-riverside-pune",
  "kohinoor-riverdale-kharadi": "kohinoor-riverdale-kharadi-riverside-pune",
  famville: "kohinoor-famville-hinjewadi-phase-2-pune",
  "kohinoor-famville": "kohinoor-famville-hinjewadi-phase-2-pune",
  "kohinoor-famville-hinjewadi": "kohinoor-famville-hinjewadi-phase-2-pune",
  "uptown-avenue": "kohinoor-uptown-avenue-punawale-pune",
  "kohinoor-uptown-avenue": "kohinoor-uptown-avenue-punawale-pune",
  "kohinoor-uptown-avenue-punawale": "kohinoor-uptown-avenue-punawale-pune",
  "kohinoor-boulevard-towers---uptown-avenue": "kohinoor-uptown-avenue-punawale-pune",
  "courtyard-one": "kohinoor-courtyard-one-wakad-pune",
  "kohinoor-courtyard-one": "kohinoor-courtyard-one-wakad-pune",
  "kohinoor-courtyard-one-wakad": "kohinoor-courtyard-one-wakad-pune",
  "royale-towers": "kohinoor-royale-towers-hinjewadi-pune",
  "kohinoor-royale-towers": "kohinoor-royale-towers-hinjewadi-pune",
  "regalia-towers": "kohinoor-regalia-towers-wakad-pune",
  "kohinoor-regalia-towers": "kohinoor-regalia-towers-wakad-pune",
  woodshire: "kohinoor-woodshire-bhugaon-bavdhan-pune",
  "kohinoor-woodshire": "kohinoor-woodshire-bhugaon-bavdhan-pune",
  "kohinoor-woodshire-bavdhan": "kohinoor-woodshire-bhugaon-bavdhan-pune",
  "viva-city": "kohinoor-viva-city-dhanori-pune",
  "kohinoor-viva-city": "kohinoor-viva-city-dhanori-pune",
  "kohinoor-viva-city-dhanori": "kohinoor-viva-city-dhanori-pune",
  "viva-pixel": "kohinoor-viva-pixel-dhanori-pune",
  "kohinoor-viva-pixel": "kohinoor-viva-pixel-dhanori-pune",
  "kohinoor-viva-pixel---phase-i": "kohinoor-viva-pixel-dhanori-pune",
  "kohinoor-viva-pixel---phase-ii": "kohinoor-viva-pixel-dhanori-pune",
  "abhimaan-homes": "kohinoor-abhimaan-homes-talegaon-pune",
  "kohinoor-abhimaan-homes": "kohinoor-abhimaan-homes-talegaon-pune",
  "kohinoor-abhimaan-talegaon": "kohinoor-abhimaan-homes-talegaon-pune",
  "kohinoor-abhimaan-homes-phase-1": "kohinoor-abhimaan-homes-talegaon-pune",
  "kbt-baner": "kohinoor-business-tower-baner-pune",
  "kohinoor-business-tower-baner": "kohinoor-business-tower-baner-pune",
  "kohinoor-business-tower---baner": "kohinoor-business-tower-baner-pune",
  "kbt-kp-annexe": "kohinoor-business-tower-kp-annexe-pune",
  "kohinoor-business-tower": "kohinoor-business-tower-kp-annexe-pune",
  "world-towers-pimpri": "kohinoor-world-towers-pimpri-pcmc-pune",
  "kohinoor-world-towers-pimpri": "kohinoor-world-towers-pimpri-pcmc-pune",
  "kohinoor-world-tower": "kohinoor-world-towers-pimpri-pcmc-pune",
  "kohinoor-kwt-phase-1-retail-offices": "kohinoor-world-towers-pimpri-pcmc-pune",
  "world-towers-kp-annexe": "kohinoor-world-towers-kp-annexe-pune",
  "kohinoor-world-tower-phase-2": "kohinoor-world-towers-kp-annexe-pune",
};

const STATIC_301_REDIRECTS: Record<string, string> = {
  "/index.html": "/",
  "/projects.html": "/projects",
  "/pune.html": "/pune",
  "/insights.html": "/insights",
  "/compare.html": "/compare",
  "/our-projects": "/projects",
  "/residential-projects": "/projects",
  "/commercial-projects": "/projects",
  "/redevelopment-projects": "/projects",
  "/nri-corner": "/insights/nri-property-investment-pune-dubai-usa-uk-singapore.html",
  "/blog": "/insights",
  "/news-articles": "/insights",
  "/press-release": "/insights",
  "/contact-us": "/#contact",
  "/ssr-help-desk": "/#contact",
  "/faqs": "/#portfolio",
  "/brand-story": "/#philosophy",
  "/ssr-philosophy": "/#philosophy",
  "/leadership-team": "/#philosophy",
  "/vision-mission-values": "/#philosophy",
  "/growth-timeline": "/#philosophy",
};

const STATIC_ASSET_EXT_RE =
  /\.(?:xml|json|txt|png|jpe?g|gif|webp|avif|svg|ico|css|js|mjs|woff2?|ttf|eot|map|pdf)$/i;

function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  let markdownQ = -1;
  let htmlQ = -1;

  for (const part of acceptHeader.split(",")) {
    const [rawType, ...params] = part.trim().toLowerCase().split(";");
    let q = 1.0;
    for (const param of params) {
      const match = param.trim().match(/^q=([0-9.]+)$/);
      if (match) {
        q = Number.parseFloat(match[1]);
      }
    }
    if (rawType === "text/markdown") {
      markdownQ = Math.max(markdownQ, q);
    } else if (rawType === "text/html" || rawType === "application/xhtml+xml") {
      htmlQ = Math.max(htmlQ, q);
    }
  }

  return markdownQ > 0 && markdownQ >= htmlQ;
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const host = (request.headers.get("host") || "").split(":")[0].toLowerCase();

  // 1. Canonicalize www.kohinoor.group, *.pages.dev & *.workers.dev -> https://kohinoor.group (301)
  if (
    host === "www.kohinoor.group" ||
    host.endsWith(".pages.dev") ||
    host.endsWith(".workers.dev")
  ) {
    return NextResponse.redirect(`${CANONICAL_ORIGIN}${pathname}${search}`, 301);
  }

  // 2. Skip asset internals
  if (pathname.startsWith("/_next") || pathname.startsWith("/images") || pathname.startsWith("/brand")) {
    return NextResponse.next();
  }

  const lowerPath = pathname.toLowerCase().replace(/\/+$/, "") || "/";

  // 3. Exact legacy static route 301 redirects (eliminates GSC 404s)
  if (STATIC_301_REDIRECTS[lowerPath]) {
    return NextResponse.redirect(
      new URL(STATIC_301_REDIRECTS[lowerPath], request.url),
      301
    );
  }

  // 4. Legacy blog detail routes -> /insights (301)
  if (lowerPath.startsWith("/blogs-detail/") || lowerPath.startsWith("/press-release-detail/")) {
    return NextResponse.redirect(new URL("/insights", request.url), 301);
  }

  // 5. Legacy /residential-projects/*, /commercial-project/*, /retail-detail/*, or short /projects/* -> canonical .html (301)
  const legacyMatch = lowerPath.match(
    /^\/(?:residential-projects|commercial-project|retail-detail|projects)\/([^/]+?)(?:\.html)?$/
  );
  if (legacyMatch) {
    const rawSlug = legacyMatch[1];
    const mapped = LEGACY_PROJECT_MAP[rawSlug];
    if (mapped) {
      const targetPath = `/projects/${mapped}.html`;
      if (pathname !== targetPath) {
        return NextResponse.redirect(new URL(targetPath, request.url), 301);
      }
    } else if (
      lowerPath.startsWith("/residential-projects/") ||
      lowerPath.startsWith("/commercial-project/") ||
      lowerPath.startsWith("/retail-detail/")
    ) {
      // Any other delivered legacy project slug -> /projects directory (301)
      return NextResponse.redirect(new URL("/projects", request.url), 301);
    }
  }

  // 6. Content Negotiation: Markdown for Agents (Accept: text/markdown)
  if (
    (request.method === "GET" || request.method === "HEAD") &&
    !lowerPath.startsWith("/api/") &&
    !lowerPath.startsWith("/.well-known/") &&
    !STATIC_ASSET_EXT_RE.test(lowerPath) &&
    prefersMarkdown(request.headers.get("accept"))
  ) {
    const rewriteUrl = new URL(
      `/api/markdown?path=${encodeURIComponent(pathname)}`,
      request.url
    );
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-kohinoor-markdown-path", pathname);
    const mdResponse = NextResponse.rewrite(rewriteUrl, {
      request: { headers: requestHeaders },
    });
    mdResponse.headers.set("Vary", "Accept");
    mdResponse.headers.set("X-Content-Type-Options", "nosniff");
    mdResponse.headers.set("X-Frame-Options", "SAMEORIGIN");
    mdResponse.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    mdResponse.headers.set(
      "X-Robots-Tag",
      "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
    );
    return mdResponse;
  }

  // 7. Harden X-Robots-Tag, Vary & Security Headers on every SSR/SSG response
  const response = NextResponse.next();
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "SAMEORIGIN");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");

  if (lowerPath.startsWith("/api/")) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  } else {
    response.headers.append("Vary", "Accept");
    response.headers.set(
      "Link",
      [
        '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
        '</api/openapi.json>; rel="service-desc"; type="application/openapi+json"',
        '</llms-full.txt>; rel="service-doc"; type="text/plain"',
        '</llms.txt>; rel="describedby"; type="text/plain"',
      ].join(", ")
    );
    response.headers.set(
      "X-Robots-Tag",
      "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
    );
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
