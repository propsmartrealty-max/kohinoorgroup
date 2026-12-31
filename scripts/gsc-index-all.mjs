#!/usr/bin/env node
/**
 * Google Search Console Sitemap Submission, URL Inspection & Indexing Script
 *
 * Uses a GCP Service Account JSON (set via GOOGLE_INDEXING_SA_JSON env var
 * or .gsc-service-account.json) to:
 *  1. Submit /sitemap.xml and /google-products.xml to Google Search Console
 *  2. Inspect URLs from /sitemap.xml via GSC URL Inspection API
 *  3. Report live indexing coverage & any non-200 URLs
 *
 * Usage:
 *   node scripts/gsc-index-all.mjs
 *   node scripts/gsc-index-all.mjs --inspect-limit 25
 */

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SITEMAP_URL = "https://kohinoor.group/sitemap.xml";
const PRODUCT_FEED_URL = "https://kohinoor.group/google-products.xml";
const GSC_SITES = ["sc-domain:kohinoor.group", "https://kohinoor.group/"];

function getArg(flag, fallback = null) {
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && idx + 1 < process.argv.length) {
    return process.argv[idx + 1];
  }
  return fallback;
}

const inspectLimit = Number.parseInt(getArg("--inspect-limit", "20"), 10) || 20;

function loadServiceAccount() {
  if (process.env.GOOGLE_INDEXING_SA_JSON) {
    return JSON.parse(process.env.GOOGLE_INDEXING_SA_JSON);
  }
  const saFile = path.join(ROOT, ".gsc-service-account.json");
  if (fs.existsSync(saFile)) {
    return JSON.parse(fs.readFileSync(saFile, "utf8"));
  }
  return null;
}

function b64url(input) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function getAccessToken(sa, scopes) {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64url(
    JSON.stringify({
      iss: sa.client_email,
      scope: scopes.join(" "),
      aud: sa.token_uri,
      exp: now + 3600,
      iat: now,
    })
  );
  const unsigned = `${header}.${claim}`;
  const sign = crypto.createSign("RSA-SHA256");
  sign.update(unsigned);
  const sig = sign
    .sign(sa.private_key, "base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  const res = await fetch(sa.token_uri, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${unsigned}.${sig}`,
    }),
  });
  const data = await res.json();
  if (!res.ok || !data.access_token) {
    throw new Error(`OAuth token error (${res.status}): ${JSON.stringify(data)}`);
  }
  return data.access_token;
}

async function fetchSitemapUrls() {
  const res = await fetch(SITEMAP_URL);
  if (!res.ok) throw new Error(`Failed to fetch ${SITEMAP_URL}: ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
}

async function verifyAllUrlsHttp200(urls) {
  let okCount = 0;
  const failures = [];
  const batchSize = 15;
  for (let i = 0; i < urls.length; i += batchSize) {
    const batch = urls.slice(i, i + batchSize);
    const results = await Promise.all(
      batch.map(async (u) => {
        try {
          const r = await fetch(u, { method: "HEAD", signal: AbortSignal.timeout(12_000) });
          return { url: u, status: r.status };
        } catch {
          return { url: u, status: 0 };
        }
      })
    );
    for (const item of results) {
      if (item.status === 200) okCount += 1;
      else failures.push(item);
    }
  }
  return { okCount, failures };
}

async function main() {
  const urls = await fetchSitemapUrls();
  console.log(`Found ${urls.length} canonical URLs in ${SITEMAP_URL}`);

  const { okCount, failures } = await verifyAllUrlsHttp200(urls);
  console.log(`Live HTTP 200 check: ${okCount}/${urls.length} passing`, failures.length ? failures : "");

  const sa = loadServiceAccount();
  if (!sa) {
    console.error("No service account found (set GOOGLE_INDEXING_SA_JSON or .gsc-service-account.json).");
    process.exit(1);
  }

  const token = await getAccessToken(sa, [
    "https://www.googleapis.com/auth/webmasters",
    "https://www.googleapis.com/auth/indexing",
  ]);

  // 1. Submit Sitemap & Product Feed to GSC
  let activeSite = null;
  for (const site of GSC_SITES) {
    for (const feed of [SITEMAP_URL, PRODUCT_FEED_URL]) {
      const putRes = await fetch(
        `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/sitemaps/${encodeURIComponent(feed)}`,
        {
          method: "PUT",
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      console.log(`GSC Sitemap PUT [${site}] ${feed} -> HTTP ${putRes.status}`);
      if (putRes.ok && !activeSite) activeSite = site;
    }
  }

  // 2. Check GSC Sitemaps status
  if (activeSite) {
    const listRes = await fetch(
      `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(activeSite)}/sitemaps`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const listData = await listRes.json();
    for (const sm of listData.sitemap || []) {
      console.log(
        `GSC Status: ${sm.path} | pending=${sm.isPending} | errors=${sm.errors} | warnings=${sm.warnings} | lastDownloaded=${sm.lastDownloaded}`
      );
    }

    // 3. Run GSC URL Inspection on top priority / sample URLs
    const sampleUrls = urls.slice(0, inspectLimit);
    console.log(`\nInspecting ${sampleUrls.length} URLs in Google Search Console (${activeSite})...`);
    let indexed = 0;
    let submittedOrDiscovered = 0;
    for (const u of sampleUrls) {
      const inspRes = await fetch("https://searchconsole.googleapis.com/v1/urlInspection/index:inspect", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inspectionUrl: u,
          siteUrl: activeSite,
          languageCode: "en-IN",
        }),
      });
      if (!inspRes.ok) {
        const err = await inspRes.text().catch(() => "");
        console.log(`INSPECT ${inspRes.status} ${u} -> ${err.slice(0, 120)}`);
        continue;
      }
      const insp = await inspRes.json();
      const idx = insp?.inspectionResult?.indexStatusResult;
      const verdict = idx?.verdict || "UNKNOWN";
      const coverage = idx?.coverageState || "UNKNOWN";
      if (verdict === "PASS") indexed += 1;
      else submittedOrDiscovered += 1;
      console.log(`INSPECT [${verdict}] ${coverage} | ${u}`);
    }
    console.log(`\nInspection summary (${sampleUrls.length} checked): PASS=${indexed}, Pending/Other=${submittedOrDiscovered}`);
  } else {
    console.log("Service account could not submit sitemap to GSC (check GSC Users & Permissions).");
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
