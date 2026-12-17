import type { MetadataRoute } from "next";

import { CRM_BASE } from "@/lib/crm/config";
import { absoluteUrl } from "@/lib/site";

/**
 * robots.txt.
 *
 * The quote pages are kept out of the index by their own robots meta rather
 * than disallowed here — a disallowed URL cannot be crawled, so the noindex
 * would never be read. Blocking the Next.js image endpoint would stop image
 * results, so it stays crawlable.
 *
 * ## Why the prefilled quote URLs are *not* disallowed
 *
 * This file used to disallow the query-string form, `/<locale>/get-quote/?`,
 * reasoning that a prefilled quote URL is not a page worth crawling. That was
 * a mistake, and Search Console reported the consequence: every prefilled CTA
 * on the site — and there is one on nearly every page — became a "Blocked by
 * robots.txt" entry.
 *
 * The block was also self-defeating. A URL Google cannot fetch is a URL whose
 * `noindex` Google cannot read, and a blocked URL that other pages link to can
 * still be indexed on the strength of those links alone. Blocking was strictly
 * worse than allowing for the one thing it was meant to achieve.
 *
 * Allowed, the two signals the page already carries do the work properly:
 * `/get-quote/` serves `robots: noindex, follow`, and `pageMetadata` gives
 * every prefilled variant a canonical pointing at the clean, parameterless
 * path. So each variant is crawled, consolidated onto one URL, and kept out of
 * the index — which is what was wanted in the first place.
 *
 * The CRM at `/admin/` is disallowed outright. The reasoning above does not
 * apply to it: there is nothing there to index under any circumstances, so
 * there is no noindex worth letting a crawler read. Its pages also carry
 * `robots: { index: false }` in their metadata, which covers a crawler that
 * ignores this file, and the proxy redirects anyone without a session before a
 * page renders at all.
 *
 *
 * ## AI crawlers are allowed, explicitly
 *
 * The `*` rule above already allowed every AI crawler — a wildcard group
 * covers an agent that has no group of its own, and none of them were ever
 * blocked here. Checked against production, GPTBot, ClaudeBot, OAI-SearchBot,
 * PerplexityBot, Google-Extended, Applebot-Extended, meta-externalagent,
 * Bytespider and CCBot all received 200.
 *
 * They are named anyway, for one reason: so that the intent is legible. A
 * reader of this file — or of robots.txt — can see that access is deliberate
 * rather than an oversight nobody has got round to closing.
 *
 * ### The trap this avoids
 *
 * robots.txt groups are not additive. A crawler obeys the single most
 * specific group that names it and ignores every other group, `*` included.
 * So naming an agent without repeating the CRM disallow would *grant* it
 * `/admin/` — the named group would be the only one it reads, and that group
 * would have no disallow in it. Every rule here therefore carries the same
 * disallow list, and it is derived from one constant rather than written
 * twice.
 *
 * ### Two kinds of agent, both listed
 *
 * Some of these fetch pages to train on. Others fetch a page at the moment
 * someone asks a question, and cite it in the answer — `OAI-SearchBot`,
 * `ChatGPT-User`, `Perplexity-User`, `Claude-User` and `DuckAssistBot` are of
 * that second kind, and they are the ones that can actually send a visitor.
 * Blocking the first kind does not stop the second, but the two groups are
 * easy to confuse, so neither is blocked and the distinction is written down
 * here instead of being rediscovered later.
 *
 * `Google-Extended` and `Applebot-Extended` are not crawlers at all: they are
 * training-use controls for content Googlebot and Applebot have already
 * fetched. Listing them changes no crawling, and withholding them would not
 * have changed any either.
 * robots.txt and sitemap.xml themselves keep no trailing slash: Next.js
 * exempts paths with a file extension from `trailingSlash: true`.
 */
/**
 * Agents that identify themselves as AI crawlers, assistants or answer
 * engines. Named so the allowance is on the record; see the header.
 */
const AI_AGENTS = [
  // OpenAI: training crawler, search index crawler, live user-triggered fetch.
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  // Anthropic.
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  // Perplexity: index crawler and live user-triggered fetch.
  "PerplexityBot",
  "Perplexity-User",
  // Training-use controls rather than crawlers.
  "Google-Extended",
  "Applebot-Extended",
  // Others that publish a named agent.
  "meta-externalagent",
  "DuckAssistBot",
  "MistralAI-User",
  "Amazonbot",
  "Bytespider",
  "cohere-ai",
  "YouBot",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  // One list, applied to every group. A named group that omitted this would
  // be granting that agent the CRM, because it would be the only group that
  // agent reads. See the header.
  const disallow = [`${CRM_BASE}/`];

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      { userAgent: AI_AGENTS, allow: "/", disallow },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: absoluteUrl("/"),
  };
}
