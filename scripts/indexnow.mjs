// Tells Bing (and the other IndexNow engines: Yandex, Seznam, Naver) which
// pages are new or changed, so they crawl them now instead of whenever they
// next read the sitemap. Google does not use IndexNow.
//
// Run by hand, when wanted (nothing runs it automatically):
//   npm run indexnow -- all       every URL in the live sitemap (after a big deploy)
//   npm run indexnow -- daily     the pages that change every day
//   add --dry-run to print the list without sending it
//
// The key is public by design: IndexNow checks that the site serves it at
// /<key>.txt (public/<key>.txt), which proves the site is ours.
// https://www.indexnow.org/documentation

const KEY = "8fbb3796f39d4095b6b2abc19e524ab4";
const SITE = process.env.SITE_URL ?? "https://troita.ro";
const HOST = new URL(SITE).host;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const MAX = 10_000; // URLs per request, the protocol's limit

const mode = process.argv[2];
const dryRun = process.argv.includes("--dry-run");
if (mode !== "all" && mode !== "daily") {
  console.error("usage: node scripts/indexnow.mjs all|daily [--dry-run]");
  process.exit(2);
}

async function get(url) {
  const r = await fetch(url, { redirect: "manual" });
  if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
  return r.text();
}

// The engines fetch the key before trusting a submission; fail here, clearly,
// rather than have them drop it silently.
const served = (await get(`${SITE}/${KEY}.txt`)).trim();
if (served !== KEY) throw new Error(`${SITE}/${KEY}.txt does not contain the key`);

/** "2026-12-03" in Romania, where the site's day turns. */
function today(offset = 0) {
  const d = new Date(Date.now() + offset * 86_400_000);
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Bucharest" }).format(d);
}

let urls;
if (mode === "all") {
  const xml = await get(`${SITE}/sitemap.xml`);
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
} else {
  urls = [
    `${SITE}/`,
    `${SITE}/azi`,
    `${SITE}/evanghelia-zilei`,
    `${SITE}/evanghelia-zilei/${today()}`,
    `${SITE}/evanghelia-zilei/${today(1)}`,
  ];
}
// Every URL must be on our host, or the whole request is refused.
urls = [...new Set(urls)].filter((u) => new URL(u).host === HOST);
if (urls.length === 0) throw new Error("no URLs to submit");

if (dryRun) {
  console.log(`${urls.length} URLs (dry run, nothing sent)`);
  console.log(urls.slice(0, 5).join("\n") + (urls.length > 5 ? `\n… ${urls.at(-1)}` : ""));
  process.exit(0);
}

for (let i = 0; i < urls.length; i += MAX) {
  const urlList = urls.slice(i, i + MAX);
  const r = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
  });
  // 200: received; 202: received, key not yet checked. Anything else is an error:
  // 400 bad request, 403 key not found or wrong, 422 URL not on host, 429 too many.
  const body = await r.text();
  console.log(`IndexNow: ${urlList.length} URLs → HTTP ${r.status}${body ? ` ${body.slice(0, 300)}` : ""}`);
  if (r.status !== 200 && r.status !== 202) process.exit(1);
}
