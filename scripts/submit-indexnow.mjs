const INDEXNOW_KEY = "kohinoorgroupindexnow2026";
const HOST = "kohinoor.group";
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`;

const smRes = await fetch(SITEMAP_URL);
if (!smRes.ok) {
  console.error(`Failed to fetch ${SITEMAP_URL}: ${smRes.status}`);
  process.exit(1);
}

const smXml = await smRes.text();
const urlList = [...smXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
console.log(`Submitting ${urlList.length} URLs from ${SITEMAP_URL} to IndexNow...`);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  }),
});

const body = await res.text().catch(() => "");
console.log(`IndexNow response: HTTP ${res.status}`, body);
if (!res.ok && res.status !== 202) {
  process.exit(1);
}
