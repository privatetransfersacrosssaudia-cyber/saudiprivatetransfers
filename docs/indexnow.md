# IndexNow

`public/9eadb09bf49e84ae99c4f5fb5a6f15f7.txt` is an IndexNow key file. It is
not a secret and it is not a mistake — do not delete it.

## What it is for

IndexNow is an open protocol that lets a site tell a search engine a URL has
appeared or changed, instead of waiting to be crawled. Bing, Yandex, Seznam
and Naver consume it from a shared endpoint. Google does not participate.

Ownership is proved by hosting a file named after the key, containing the
key and nothing else, at the site root:

    https://privatetransfersacrosssaudia.com/9eadb09bf49e84ae99c4f5fb5a6f15f7.txt

If that file stops resolving, every submission is rejected.

## Submitting

    POST https://api.indexnow.org/indexnow
    Content-Type: application/json

    {
      "host": "privatetransfersacrosssaudia.com",
      "key": "9eadb09bf49e84ae99c4f5fb5a6f15f7",
      "keyLocation": "https://privatetransfersacrosssaudia.com/9eadb09bf49e84ae99c4f5fb5a6f15f7.txt",
      "urlList": ["https://privatetransfersacrosssaudia.com/en/..."]
    }

`200` means accepted. `202` means accepted but the key had not been verified
yet. `422` usually means a URL in the list does not belong to `host`.

Up to 10,000 URLs per request. There is no daily quota — that limit belongs
to Bing Webmaster Tools' manual URL submission form, which is a different
mechanism.

## The rules worth remembering

- **Only submit URLs that already return 200.** Submitting a URL that 404s
  is a wasted signal at best. Deploy first, then submit.
- **Submit on change, not on a schedule.** Re-submitting unchanged URLs
  repeatedly is the one thing that gets a key ignored.
- Submission is a request to crawl, not a promise to index. Whether a page
  is indexed, and how it ranks, is still the search engine's decision.

## Other search-engine files in `public/`

Same rule as the key file above: these look like junk, they are not, and
deleting one silently un-verifies the site at that search engine.

| File | For | Must serve at |
| --- | --- | --- |
| `9eadb09bf49e84ae99c4f5fb5a6f15f7.txt` | IndexNow (Bing, Yandex, Seznam, Naver) | `/9eadb09bf49e84ae99c4f5fb5a6f15f7.txt` |
| `yandex_9f93c5f8fdb64888.html` | Yandex Webmaster site ownership | `/yandex_9f93c5f8fdb64888.html` |

Both are served straight from `public/` and are deliberately outside the
locale routing, so they have no `/en/` or `/ar/` prefix and no trailing
slash. `trailingSlash: true` applies to routes, not to static assets, so
locally a request for the exact filename returns 200 with no redirect.

### The `.html` one needed a deploy-config change

Local 200 was not enough. In production the `.html` file answered **307**
with `Location: /yandex_9f93c5f8fdb64888` — the body was correct at the
extensionless path, but the verifier asks for the `.html` path and a
redirect is not a pass.

The cause is Cloudflare Workers Static Assets, not Next.js. Its
`html_handling` option defaults to `auto-trailing-slash`, which strips
`.html` and redirects. `wrangler.jsonc` now sets `"html_handling": "none"`
so asset paths are served exactly as requested.

That is safe here because the Worker renders every page itself: the only
`.html` under `.open-next/assets` is this verification file. The check that
proves it is `/en/dammam.html`, which returns **404** rather than resolving
to the Dammam page — no page depends on the stripping.

The `.txt` key file was never affected; `html_handling` only touches
`.html`. Any future verification file dropped in `public/` is now served
verbatim, whatever its extension.

Bing Webmaster Tools is verified separately, by an API key kept in `.env`,
not by a file here.
