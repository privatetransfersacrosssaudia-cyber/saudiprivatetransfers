#!/usr/bin/env node
/**
 * Duplicate and near-duplicate FAQ questions.
 *
 *   npm run build && npm start &
 *   node scripts/faq-duplicates.mjs            # English, default thresholds
 *   node scripts/faq-duplicates.mjs --locale ar
 *   node scripts/faq-duplicates.mjs --jaccard 0.8 --trigram 0.8 --only-duplicates
 *   node scripts/faq-duplicates.mjs --base https://example.com --delay 250
 *
 * Reads every URL in the sitemap, pulls the FAQPage out of each page's
 * JSON-LD, and compares the questions pairwise. It needs a running server
 * rather than the content files because a page decides its own list — the
 * `only` flag drops some entries in one locale — so the rendered graph is the
 * only place the real list exists.
 *
 * ## Why not just compare strings
 *
 * Exact matching finds identical questions and nothing else. It missed "How
 * long will the journey take?" against "How long does the journey take?" for
 * as long as both were published, because one word differed. So this compares
 * two normalised measures: token-set overlap with the grammatical words
 * removed, and character-trigram overlap.
 *
 * ## Why similarity alone is not the answer
 *
 * Raw similarity is dominated by false positives. Most high-scoring pairs on
 * this site share a sentence frame but name different places — "the drive from
 * Riyadh to Taif" against "to Hail" — and those are correct: a route page
 * *should* ask about its own route, in the site's own voice. Reporting them as
 * duplicates would push someone towards making the cluster worse.
 *
 * Two tests separate the real ones:
 *
 * - **PARALLEL** — the proper nouns differ, so the two questions are about
 *   different places. Same frame, different subject. Leave alone.
 * - **MIRRORED** — the pages are each other's reverse route, or the questions
 *   name the same places in opposite order. A token set has no word order, so
 *   "Dammam to Bahrain" and "Bahrain to Dammam" score 1.00 while asking
 *   opposite questions. Leave alone.
 * - **DUPLICATE** — everything else that scores above the thresholds. These
 *   are the ones worth reading.
 *
 * ## Read the output; do not apply it
 *
 * DUPLICATE is a shortlist, not a verdict. The proper-noun test keys on
 * capitalisation, so it does not work in Arabic at all — an Arabic run
 * classifies almost everything as DUPLICATE and has to be read by hand. Even
 * in English it has known blind spots: `/jazan/` asking "Do you drive from
 * Jazan to Abha, Najran or Riyadh?" and `/najran/` asking "Do you drive from
 * Najran to Abha, Jazan or Riyadh?" have identical word sets and opposite
 * origins, and neither test catches it because both pages are city hubs rather
 * than reverse-route slugs.
 *
 * Exit code is 0 unless `--fail-on-exact` is passed, which exits 1 if any two
 * pages carry a byte-identical question. That is the part safe to gate CI on.
 */

const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? fallback : args[i + 1];
};
const has = (name) => args.includes(`--${name}`);

const BASE = flag("base", "http://localhost:3159").replace(/\/$/, "");
const LOCALE = flag("locale", "en");
const JACCARD = Number(flag("jaccard", 0.6));
const TRIGRAM = Number(flag("trigram", 0.6));
const DELAY = Number(flag("delay", 0));
const ONLY_DUPES = has("only-duplicates");
const FAIL_ON_EXACT = has("fail-on-exact");

/**
 * Words carrying no distinguishing weight in a question of this kind.
 * Dropping them is what lets "how long WILL THE journey take" meet "how long
 * DOES THE journey take"; keeping the nouns is what stops Bahrain meeting
 * Kuwait.
 */
const STOP_EN = new Set(
  ("a an the is are was were do does did can could will would shall should may " +
   "might must i me my we us our you your it its of to in on at for from with " +
   "and or if that this these those there here what when where which who whom " +
   "how why be been being have has had get got")
    .split(" ")
);
const STOP_AR = new Set(
  "هل من في على إلى عن مع أو و ما هي هو هذا هذه ذلك التي الذي كم أي إن كان يكون لا نعم عند بعد قبل كل أن"
    .split(" ")
);

const normalise = (s) => {
  let t = s.toLowerCase();
  if (LOCALE === "ar") {
    t = t
      .replace(/[ً-ْٰـ]/g, "") // tashkeel and tatweel
      .replace(/[آأإٱ]/g, "ا") // alef forms
      .replace(/ى/g, "ي") // alef maqsura to ya
      .replace(/ة/g, "ه"); // ta marbuta to ha
  }
  return t.replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
};

const tokens = (s) => {
  const stop = LOCALE === "ar" ? STOP_AR : STOP_EN;
  return new Set(normalise(s).split(" ").filter((w) => w && !stop.has(w)));
};

const trigrams = (s) => {
  const t = ` ${normalise(s)} `;
  const g = new Set();
  for (let i = 0; i < t.length - 2; i++) g.add(t.slice(i, i + 3));
  return g;
};

const jaccard = (a, b) => {
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  const union = a.size + b.size - inter;
  return union ? inter / union : 0;
};

/** Proper nouns, which is what says whether two questions share a subject. */
const propers = (q) => {
  const set = new Set();
  q.split(/[\s,?.]+/)
    .filter(Boolean)
    .forEach((w, i) => {
      const bare = w.replace(/[^A-Za-z'-]/g, "");
      // Index 0 is capitalised by grammar rather than by meaning.
      if (i > 0 && /^[A-Z]/.test(bare)) set.add(bare.toLowerCase().replace(/^non-/, ""));
    });
  return set;
};

const sameSubject = (a, b) => {
  const A = propers(a);
  const B = propers(b);
  if (A.size !== B.size) return false;
  for (const x of A) if (!B.has(x)) return false;
  return true;
};

const slugOf = (p) => p.split("/")[2] ?? "";

const reverseRoutes = (a, b) => {
  const m = /^(.+)-to-(.+)$/.exec(slugOf(a));
  const n = /^(.+)-to-(.+)$/.exec(slugOf(b));
  return Boolean(m && n && m[1] === n[2] && m[2] === n[1]);
};

const sharedInOrder = (s, other) =>
  normalise(s)
    .split(" ")
    .filter((w) => w.length > 3 && normalise(other).includes(w));

const mirrored = (A, B) => {
  if (reverseRoutes(A.p, B.p)) return true;
  const a = sharedInOrder(A.q, B.q);
  const b = sharedInOrder(B.q, A.q);
  return (
    a.length >= 2 &&
    b.length >= 2 &&
    a.join() !== b.join() &&
    a.slice().reverse().join() === b.join()
  );
};

// --- Collect ------------------------------------------------------------------

let sitemap;
try {
  sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
} catch (error) {
  console.error(`Could not reach ${BASE} — start the server first.\n  ${error.message}`);
  process.exit(2);
}

const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => new URL(m[1]).pathname)
  .filter((p) => p.startsWith(`/${LOCALE}/`));

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Fetch one page, retrying a failure three times with a widening pause.
 *
 * A non-200 matters as much as a thrown error: an error page parses fine and
 * simply has no FAQPage in it, so without this check an unreachable page is
 * indistinguishable from a page that correctly has no FAQ, and the run quietly
 * undercounts. Against production that is not hypothetical — enough requests
 * in a row get throttled, and a different handful fails on each run.
 */
const fetchPage = async (p) => {
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt > 0) await sleep(1000 * attempt);
    try {
      const res = await fetch(BASE + p);
      if (res.ok) return { html: await res.text() };
      if (res.status >= 400 && res.status < 500 && res.status !== 408 && res.status !== 429) {
        return { error: `HTTP ${res.status}` };
      }
    } catch (error) {
      if (attempt === 2) return { error: error.message };
    }
  }
  return { error: "unreachable after 3 attempts" };
};

const items = [];
const unreachable = [];
for (const p of paths) {
  if (DELAY) await sleep(DELAY);
  const { html, error } = await fetchPage(p);
  if (error) {
    unreachable.push(`${p} (${error})`);
    continue;
  }
  const block = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html);
  if (!block) continue;
  let graph;
  try {
    graph = JSON.parse(block[1])["@graph"] ?? [];
  } catch {
    unreachable.push(`${p} (unparseable JSON-LD)`);
    continue;
  }
  const faq = graph.find((n) => n["@type"] === "FAQPage");
  for (const q of faq?.mainEntity ?? []) {
    items.push({ p, q: q.name, t: tokens(q.name), g: trigrams(q.name) });
  }
}

// --- Compare ------------------------------------------------------------------

const hits = [];
let exact = 0;
for (let i = 0; i < items.length; i++) {
  for (let k = i + 1; k < items.length; k++) {
    const A = items[i];
    const B = items[k];
    if (A.p === B.p) continue;
    if (A.q === B.q) exact++;
    const j = jaccard(A.t, B.t);
    const g = jaccard(A.g, B.g);
    if (j >= JACCARD || g >= TRIGRAM) hits.push({ j, g, A, B });
  }
}

hits.sort((x, y) => y.j + y.g - (x.j + x.g));

let duplicate = 0;
let parallel = 0;
let mirror = 0;
for (const h of hits) {
  const isMirror = mirrored(h.A, h.B);
  const isParallel = !isMirror && !sameSubject(h.A.q, h.B.q);
  const tag = isMirror ? "MIRRORED" : isParallel ? "PARALLEL" : "DUPLICATE";
  if (isMirror) mirror++;
  else if (isParallel) parallel++;
  else duplicate++;
  if (ONLY_DUPES && tag !== "DUPLICATE") continue;
  console.log(`\n[${tag}] jaccard=${h.j.toFixed(2)} trigram=${h.g.toFixed(2)}`);
  console.log(`  ${h.A.p}\n    "${h.A.q}"`);
  console.log(`  ${h.B.p}\n    "${h.B.q}"`);
}

console.log(
  `\n${LOCALE}: ${items.length} questions across ${paths.length - unreachable.length} ` +
    `of ${paths.length} pages; ` +
    `${hits.length} pair(s) at jaccard>=${JACCARD} or trigram>=${TRIGRAM}`
);
console.log(
  `${duplicate} duplicate, ${parallel} parallel (same frame, different place), ` +
    `${mirror} mirrored route pair(s)`
);
console.log(`${exact} byte-identical pair(s)`);

if (unreachable.length) {
  // Loud, and fatal: a run that missed pages has not checked them, and the
  // counts above are a floor rather than a total. Silence here once made a
  // throttled production run look like 23 questions had gone missing.
  console.error(
    `\n${unreachable.length} page(s) could not be read, so this run is incomplete:`
  );
  for (const u of unreachable) console.error(`  ${u}`);
  console.error(`Re-run with --delay 250 if the host is throttling.`);
  process.exit(2);
}

if (FAIL_ON_EXACT && exact > 0) {
  console.error(`\n${exact} identical question(s) on more than one page.`);
  process.exit(1);
}
