// Announces URLs to IndexNow — the protocol Bing, Yandex, Seznam and Naver
// consume. Google does not participate; see docs/indexnow.md.
//
//   node scripts/submit-indexnow.mjs /en/jeddah/ /ar/jeddah/
//   node scripts/submit-indexnow.mjs --file paths.txt
//   node scripts/submit-indexnow.mjs --unsubmitted
//   node scripts/submit-indexnow.mjs --dry-run /en/jeddah/
//
// ## Why this script exists
//
// Every submission before 2026-12-17 was made by a throwaway script in a
// scratchpad directory, and nothing recorded what was sent. Answering "which
// URLs have never been announced?" meant reading those scripts back out of a
// temp folder that a reboot clears. Three of them had already been
// overwritten, so part of the history is simply gone.
//
// This script is the committed replacement. It appends every run to
// docs/indexnow-submissions.md, so the record lives in the repository and
// survives the machine.
//
// ## The key is not a secret
//
// It is read from the file in public/ that is named after itself — the same
// file that proves ownership to the endpoints. It is public by design, but
// this script still never prints it, because a key in a terminal transcript
// is a key in a bug report.
//
// ## --unsubmitted
//
// Reads the live sitemap, subtracts every path the log already records, and
// announces the remainder. That is the question this script was written to
// answer, so it is a flag rather than a recipe.

import { appendFileSync, existsSync, readFileSync, readdirSync } from "node:fs";

const ORIGIN = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://privatetransfersacrosssaudia.com"
).replace(/\/$/, "");
const HOST = new URL(ORIGIN).host;
const LOG = "docs/indexnow-submissions.md";

// A generic client name. The site owner's own details never go to a third
// party, and an identifiable agent string is exactly that.
const UA = { "user-agent": "Mozilla/5.0 (compatible; site-maintenance-script)" };

const ENDPOINTS = [
  "https://www.bing.com/indexnow",
  "https://api.indexnow.org/indexnow",
];

/** Reads the key file from public/, verifying its body matches its name. */
function readKey() {
  const file = readdirSync("public").find((f) => /^[0-9a-f]{8,128}\.txt$/.test(f));
  if (!file) {
    throw new Error(
      "No IndexNow key file in public/. See docs/indexnow.md — it is named " +
        "after the key it contains and must not be deleted."
    );
  }
  const key = readFileSync(`public/${file}`, "utf8").trim();
  // The endpoints fetch keyLocation and compare it to `key`. A mismatch fails
  // every submission with an unhelpful error, so it is caught here instead.
  if (`${key}.txt` !== file) {
    throw new Error(`public/${file} does not contain exactly its own name as its body.`);
  }
  return { key, keyLocation: `${ORIGIN}/${file}` };
}

/** Every path the log already records, as a Set. */
function alreadySubmitted() {
  if (!existsSync(LOG)) return new Set();
  const paths = readFileSync(LOG, "utf8").match(/^\/(?:en|ar)\/[^\s]*$/gm) ?? [];
  // The home pages are "/en/" and "/ar/", which the pattern above also covers.
  return new Set(paths);
}

async function sitemapPaths() {
  const response = await fetch(`${ORIGIN}/sitemap.xml`, { headers: UA });
  if (!response.ok) {
    throw new Error(`Could not read the sitemap: ${response.status} ${response.statusText}`);
  }
  const xml = await response.text();
  // <loc> only. The sitemap also carries <xhtml:link> hreflang alternates for
  // the same pages, and counting those would submit everything twice.
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
    m[1].trim().replace(ORIGIN, "")
  );
}

/**
 * Checks every URL serves 200 before anything is announced.
 *
 * docs/indexnow.md: "Only submit URLs that already return 200." A 404 handed
 * to IndexNow is a wasted signal, and a batch full of them is how a key stops
 * being trusted. Submitting mid-deploy is the usual way this goes wrong, so
 * the check runs every time and the script refuses rather than warns.
 */
async function preflight(paths) {
  const bad = [];
  for (const path of paths) {
    const response = await fetch(ORIGIN + path, { headers: UA, redirect: "manual" });
    if (response.status !== 200) bad.push({ path, status: response.status });
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  return bad;
}

function appendToLog(paths, results) {
  const date = new Date().toISOString().slice(0, 10);
  const status = results.map((r) => `\`${r.endpoint}\` → ${r.status}`).join(" · ");
  const entry =
    `\n## ${date} — ${paths.length} URL${paths.length === 1 ? "" : "s"}\n\n` +
    `${status}\n\n` +
    "```\n" +
    paths.join("\n") +
    "\n```\n";
  appendFileSync(LOG, entry, "utf8");
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const unsubmitted = args.includes("--unsubmitted");

  let paths = args.filter((a) => !a.startsWith("--"));

  const fileIndex = args.indexOf("--file");
  if (fileIndex !== -1) {
    const file = args[fileIndex + 1];
    if (!file) throw new Error("--file needs a path.");
    paths = paths.filter((p) => p !== file);
    paths.push(
      ...readFileSync(file, "utf8")
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean)
    );
  }

  if (unsubmitted) {
    const submitted = alreadySubmitted();
    const all = await sitemapPaths();
    paths = all.filter((p) => !submitted.has(p));
    console.log(
      `Sitemap: ${all.length}. Already in ${LOG}: ${all.length - paths.length}. ` +
        `To announce: ${paths.length}.`
    );
  }

  // Accept full URLs too, but keep the log in paths so it stays diffable and
  // greppable against the sitemap.
  paths = paths.map((p) => (p.startsWith(ORIGIN) ? p.slice(ORIGIN.length) : p));

  const offHost = paths.filter((p) => !p.startsWith("/"));
  if (offHost.length > 0) {
    throw new Error(`Not a path on this host: ${offHost.join(", ")}`);
  }

  if (paths.length === 0) {
    console.log("Nothing to announce.");
    return;
  }

  const { key, keyLocation } = readKey();

  console.log(`Pre-flighting ${paths.length} URL(s)...`);
  const bad = await preflight(paths);
  for (const { path, status } of bad) console.log(`  ${status}  ${path}`);
  console.log(`${paths.length - bad.length}/${paths.length} return 200.`);
  if (bad.length > 0) {
    console.error("\nRefusing to submit: deploy first, then announce.");
    process.exit(1);
  }

  if (dryRun) {
    console.log("\n--dry-run: nothing sent, nothing logged. Would announce:\n");
    for (const path of paths) console.log(`  ${path}`);
    return;
  }

  const body = JSON.stringify({
    host: HOST,
    key,
    keyLocation,
    urlList: paths.map((p) => ORIGIN + p),
  });

  const results = [];
  for (const endpoint of ENDPOINTS) {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body,
      signal: AbortSignal.timeout(60_000),
    });
    console.log(`${endpoint.padEnd(38)} -> ${response.status} ${response.statusText}`);
    results.push({ endpoint: new URL(endpoint).host, status: response.status });
  }

  appendToLog(paths, results);
  console.log(`\nAnnounced ${paths.length} URL(s). Recorded in ${LOG}.`);
  console.log(
    "Acceptance means queued for crawling, not indexed. Whether a page is " +
      "indexed, and how it ranks, stays the search engine's decision."
  );
}

main().catch((error) => {
  console.error(`\n${error instanceof Error ? error.message : error}`);
  process.exit(1);
});
