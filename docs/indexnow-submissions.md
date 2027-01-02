# IndexNow submission log

Every run of `scripts/submit-indexnow.mjs` appends a section here. The script
also reads this file: `--unsubmitted` announces the sitemap paths it does not
already find below.

Keep it in the repository. Before this file existed, submissions were made by
throwaway scripts in a temp directory and nothing recorded what was sent —
answering "has this URL ever been announced?" meant reading those scripts back
out of a folder a reboot clears, and three had already been overwritten.

**Acceptance is not indexing.** A `200` from an endpoint means the URLs were
queued for crawling. Whether a page is indexed, and how it ranks, stays the
search engine's decision. See `docs/indexnow.md` for the protocol itself.

**Do not re-run this over the whole sitemap on a schedule.** Announcing
unchanged URLs repeatedly is the one habit that gets a key ignored. Announce on
change.

---

## Before 2026-12-17 — reconstructed, incomplete

Recovered from the throwaway scripts still on disk when this log was created.
It is a floor, not a full history: anything submitted during November used
scripts that no longer exist, and the Dec 11 path list was overwritten the
following day. A path missing from this section may still have been announced.

### 2026-12-12 — 10 URLs

The Dammam–Kuwait page and the pages that gained a link to it.

```
/en/dammam-to-kuwait/
/ar/dammam-to-kuwait/
/en/saudi-arabia-to-kuwait/
/ar/saudi-arabia-to-kuwait/
/en/dammam/
/ar/dammam/
/en/jubail/
/ar/jubail/
/en/city-to-city-transfers/
/ar/city-to-city-transfers/
```

### 2026-12-12 — 10 URLs

The Dammam–Doha page and the pages that gained a link to it.

```
/en/dammam-to-doha/
/ar/dammam-to-doha/
/en/saudi-arabia-to-qatar/
/ar/saudi-arabia-to-qatar/
/en/riyadh-to-doha/
/ar/riyadh-to-doha/
/en/dammam/
/ar/dammam/
/en/city-to-city-transfers/
/ar/city-to-city-transfers/
```

### 2026-12-12 — 10 URLs

The Bahrain–Dammam return leg and the pages that gained a link to it.

```
/en/bahrain-to-dammam/
/ar/bahrain-to-dammam/
/en/dammam-to-bahrain/
/ar/dammam-to-bahrain/
/en/saudi-arabia-to-bahrain/
/ar/saudi-arabia-to-bahrain/
/en/dammam-airport-transfers/
/ar/dammam-airport-transfers/
/en/city-to-city-transfers/
/ar/city-to-city-transfers/
```

### 2026-12-12 — 4 URLs

The two Ziyarat pages.

```
https://privatetransfersacrosssaudia.com/en/makkah-ziyarat-transfers/
https://privatetransfersacrosssaudia.com/ar/makkah-ziyarat-transfers/
https://privatetransfersacrosssaudia.com/en/madinah-ziyarat-transfers/
https://privatetransfersacrosssaudia.com/ar/madinah-ziyarat-transfers/
```

### 2026-12-14 — 52 URLs

Pages whose FAQ questions were renamed to remove near-duplicates.

```
/en/alula/
/ar/alula/
/en/cross-border-transfers/
/ar/cross-border-transfers/
/en/dammam/
/ar/dammam/
/en/dammam-to-bahrain/
/ar/dammam-to-bahrain/
/en/dammam-to-kuwait/
/ar/dammam-to-kuwait/
/en/jeddah/
/ar/jeddah/
/en/jeddah-airport-transfers/
/ar/jeddah-airport-transfers/
/en/jeddah-to-madinah/
/ar/jeddah-to-madinah/
/en/jeddah-to-makkah/
/ar/jeddah-to-makkah/
/en/madinah-airport-transfers/
/ar/madinah-airport-transfers/
/en/madinah-hotel-transfers/
/ar/madinah-hotel-transfers/
/en/madinah-ziyarat-transfers/
/ar/madinah-ziyarat-transfers/
/en/makkah/
/ar/makkah/
/en/makkah-hotel-transfers/
/ar/makkah-hotel-transfers/
/en/makkah-to-madinah/
/ar/makkah-to-madinah/
/en/makkah-ziyarat-transfers/
/ar/makkah-ziyarat-transfers/
/en/riyadh-airport-transfers/
/ar/riyadh-airport-transfers/
/en/riyadh-to-buraydah/
/ar/riyadh-to-buraydah/
/en/riyadh-to-dammam/
/ar/riyadh-to-dammam/
/en/riyadh-to-dubai/
/ar/riyadh-to-dubai/
/en/riyadh-to-hail/
/ar/riyadh-to-hail/
/en/riyadh-to-madinah/
/ar/riyadh-to-madinah/
/en/riyadh-to-makkah/
/ar/riyadh-to-makkah/
/en/saudi-arabia-to-uae/
/ar/saudi-arabia-to-uae/
/en/saudi-to-bahrain/
/ar/saudi-to-bahrain/
/en/taif/
/ar/taif/
```

### 2026-12-14 — 18 URLs

The two new Riyadh crossings, and the pages that gained a link to them.

```
/en/riyadh-to-bahrain/
/ar/riyadh-to-bahrain/
/en/riyadh-to-kuwait/
/ar/riyadh-to-kuwait/
/en/saudi-arabia-to-bahrain/
/ar/saudi-arabia-to-bahrain/
/en/saudi-arabia-to-kuwait/
/ar/saudi-arabia-to-kuwait/
/en/riyadh-to-al-khobar/
/ar/riyadh-to-al-khobar/
/en/dammam-to-bahrain/
/ar/dammam-to-bahrain/
/en/dammam-to-kuwait/
/ar/dammam-to-kuwait/
/en/riyadh-to-doha/
/ar/riyadh-to-doha/
/en/riyadh-to-dubai/
/ar/riyadh-to-dubai/
```

---

## 2026-12-17 — 100 URLs

`www.bing.com` → 200 · `api.indexnow.org` → 200

Catch-up pass: every sitemap path with no submission on record, including
the nine regional airport pages and all four return legs.

```
/en/
/en/riyadh/
/en/riyadh-to-jeddah/
/en/jeddah-to-riyadh/
/en/dubai-to-riyadh/
/en/doha-to-riyadh/
/en/riyadh-to-qassim/
/en/qassim-to-riyadh/
/en/riyadh-to-taif/
/en/riyadh-to-alula/
/en/riyadh-railway-station-transfers/
/en/riyadh-hotel-transfers/
/en/jeddah-hotel-transfers/
/en/jeddah-haramain-station-transfers/
/en/umrah-transfers/
/en/airport-transfers/
/en/hotel-transfers/
/en/ziyarat-transfers/
/en/private-day-trips/
/en/saudi-arabia-to-oman/
/en/saudi-arabia-to-jordan/
/en/alula-airport-transfers/
/en/abha-airport-transfers/
/en/taif-airport-transfers/
/en/al-ahsa-airport-transfers/
/en/tabuk-airport-transfers/
/en/yanbu-airport-transfers/
/en/qassim-airport-transfers/
/en/jazan-airport-transfers/
/en/najran-airport-transfers/
/en/makkah-haramain-station-transfers/
/en/madinah-haramain-station-transfers/
/en/al-kharj/
/en/diriyah/
/en/shaqra/
/en/rabigh/
/en/madinah/
/en/yanbu/
/en/al-ahsa/
/en/abha/
/en/jazan/
/en/najran/
/en/tabuk/
/en/buraydah/
/en/unaizah/
/en/credits/
/en/about/
/en/contact/
/en/privacy/
/en/terms/
/ar/
/ar/riyadh/
/ar/riyadh-to-jeddah/
/ar/jeddah-to-riyadh/
/ar/dubai-to-riyadh/
/ar/doha-to-riyadh/
/ar/riyadh-to-qassim/
/ar/qassim-to-riyadh/
/ar/riyadh-to-taif/
/ar/riyadh-to-alula/
/ar/riyadh-railway-station-transfers/
/ar/riyadh-hotel-transfers/
/ar/jeddah-hotel-transfers/
/ar/jeddah-haramain-station-transfers/
/ar/umrah-transfers/
/ar/airport-transfers/
/ar/hotel-transfers/
/ar/ziyarat-transfers/
/ar/private-day-trips/
/ar/saudi-arabia-to-oman/
/ar/saudi-arabia-to-jordan/
/ar/alula-airport-transfers/
/ar/abha-airport-transfers/
/ar/taif-airport-transfers/
/ar/al-ahsa-airport-transfers/
/ar/tabuk-airport-transfers/
/ar/yanbu-airport-transfers/
/ar/qassim-airport-transfers/
/ar/jazan-airport-transfers/
/ar/najran-airport-transfers/
/ar/makkah-haramain-station-transfers/
/ar/madinah-haramain-station-transfers/
/ar/al-kharj/
/ar/diriyah/
/ar/shaqra/
/ar/rabigh/
/ar/madinah/
/ar/yanbu/
/ar/al-ahsa/
/ar/abha/
/ar/jazan/
/ar/najran/
/ar/tabuk/
/ar/buraydah/
/ar/unaizah/
/ar/credits/
/ar/about/
/ar/contact/
/ar/privacy/
/ar/terms/
```

## 2026-12-17 — 73 URLs

`www.bing.com` → 200 · `api.indexnow.org` → 200

```
/ar/airport-transfers/
/ar/bahrain-to-dammam/
/ar/city-to-city-transfers/
/ar/dammam-to-kuwait/
/ar/doha-to-riyadh/
/ar/dubai-to-riyadh/
/ar/hotel-transfers/
/ar/jazan/
/ar/jeddah-to-madinah/
/ar/jeddah-to-riyadh/
/ar/madinah-airport-transfers/
/ar/madinah-hotel-transfers/
/ar/makkah-to-madinah/
/ar/najran/
/ar/riyadh-to-al-khobar/
/ar/riyadh-to-dammam/
/ar/riyadh-to-doha/
/ar/riyadh-to-jeddah/
/ar/riyadh-to-kuwait/
/ar/riyadh/
/ar/umrah-transfers/
/ar/ziyarat-transfers/
/en/abha/
/en/airport-transfers/
/en/bahrain-to-dammam/
/en/city-to-city-transfers/
/en/cross-border-transfers/
/en/dammam-airport-transfers/
/en/dammam-to-bahrain/
/en/dammam-to-doha/
/en/dammam-to-kuwait/
/en/doha-to-riyadh/
/en/dubai-to-riyadh/
/en/hotel-transfers/
/en/jazan/
/en/jeddah-airport-transfers/
/en/jeddah-haramain-station-transfers/
/en/jeddah-hotel-transfers/
/en/jeddah-to-madinah/
/en/jeddah-to-riyadh/
/en/madinah-airport-transfers/
/en/madinah-haramain-station-transfers/
/en/madinah-ziyarat-transfers/
/en/makkah-haramain-station-transfers/
/en/makkah-hotel-transfers/
/en/makkah-to-madinah/
/en/makkah-ziyarat-transfers/
/en/najran/
/en/private-day-trips/
/en/qassim-to-riyadh/
/en/riyadh-airport-transfers/
/en/riyadh-hotel-transfers/
/en/riyadh-railway-station-transfers/
/en/riyadh-to-al-khobar/
/en/riyadh-to-alula/
/en/riyadh-to-bahrain/
/en/riyadh-to-buraydah/
/en/riyadh-to-dammam/
/en/riyadh-to-doha/
/en/riyadh-to-dubai/
/en/riyadh-to-jeddah/
/en/riyadh-to-kuwait/
/en/riyadh-to-madinah/
/en/riyadh-to-qassim/
/en/riyadh-to-taif/
/en/riyadh/
/en/saudi-arabia-to-jordan/
/en/saudi-arabia-to-uae/
/en/tabuk/
/en/umrah-transfers/
/en/unaizah/
/en/yanbu-airport-transfers/
/en/ziyarat-transfers/
```

## 2026-12-17 — 18 URLs

`www.bing.com` → 200 · `api.indexnow.org` → 200

```
/en/
/en/riyadh-to-makkah/
/en/diriyah/
/en/shaqra/
/en/riyadh-to-hail/
/en/makkah/
/en/saudi-arabia-to-qatar/
/en/madinah-hotel-transfers/
/en/al-kharj/
/en/madinah/
/en/yanbu/
/en/jeddah-to-makkah/
/en/jeddah/
/ar/makkah/
/ar/jeddah-haramain-station-transfers/
/ar/riyadh-to-dubai/
/ar/riyadh-to-madinah/
/ar/taif/
```

## 2026-12-21 — 4 URLs

`www.bing.com` → 200 · `api.indexnow.org` → 200

```
/en/riyadh/
/ar/riyadh/
/en/madinah-to-alula/
/ar/madinah-to-alula/
```

## 2026-12-22 — 12 URLs

`www.bing.com` → 200 · `api.indexnow.org` → 200

```
/en/makkah-to-taif/
/ar/makkah-to-taif/
/en/taif-to-makkah/
/ar/taif-to-makkah/
/en/contact/
/ar/contact/
/en/taif/
/ar/taif/
/en/makkah/
/ar/makkah/
/en/city-to-city-transfers/
/ar/city-to-city-transfers/
```

## 2026-12-23 — 4 URLs

`www.bing.com` → 200 · `api.indexnow.org` → 200

```
/en/makkah-to-taif/
/ar/makkah-to-taif/
/en/taif-to-makkah/
/ar/taif-to-makkah/
```

## 2026-12-31 — 12 URLs

`www.bing.com` → 200 · `api.indexnow.org` → 200

```
/en/jeddah-to-taif/
/ar/jeddah-to-taif/
/en/taif/
/ar/taif/
/en/jeddah/
/ar/jeddah/
/en/makkah-to-taif/
/ar/makkah-to-taif/
/en/taif-to-makkah/
/ar/taif-to-makkah/
/en/city-to-city-transfers/
/ar/city-to-city-transfers/
```

## 2026-12-31 — 12 URLs

`www.bing.com` → 200 · `api.indexnow.org` → 200

```
/en/taif-to-jeddah/
/ar/taif-to-jeddah/
/en/jeddah-to-taif/
/ar/jeddah-to-taif/
/en/taif-to-makkah/
/ar/taif-to-makkah/
/en/taif/
/ar/taif/
/en/jeddah/
/ar/jeddah/
/en/city-to-city-transfers/
/ar/city-to-city-transfers/
```

## 2026-12-31 — 10 URLs

`www.bing.com` → 200 · `api.indexnow.org` → 200

```
/en/riyadh-to-hofuf/
/ar/riyadh-to-hofuf/
/en/al-ahsa/
/ar/al-ahsa/
/en/riyadh-to-dammam/
/ar/riyadh-to-dammam/
/en/riyadh/
/ar/riyadh/
/en/city-to-city-transfers/
/ar/city-to-city-transfers/
```

## 2026-12-31 — 10 URLs

`www.bing.com` → 200 · `api.indexnow.org` → 200

```
/en/dammam-to-hofuf/
/ar/dammam-to-hofuf/
/en/dammam/
/ar/dammam/
/en/al-ahsa/
/ar/al-ahsa/
/en/riyadh-to-hofuf/
/ar/riyadh-to-hofuf/
/en/city-to-city-transfers/
/ar/city-to-city-transfers/
```

## 2026-12-31 — 96 URLs

`www.bing.com` → 200 · `api.indexnow.org` → 200

```
/en/alula-airport-transfers/
/ar/alula-airport-transfers/
/en/abha-airport-transfers/
/ar/abha-airport-transfers/
/en/taif-airport-transfers/
/ar/taif-airport-transfers/
/en/al-ahsa-airport-transfers/
/ar/al-ahsa-airport-transfers/
/en/tabuk-airport-transfers/
/ar/tabuk-airport-transfers/
/en/yanbu-airport-transfers/
/ar/yanbu-airport-transfers/
/en/qassim-airport-transfers/
/ar/qassim-airport-transfers/
/en/jazan-airport-transfers/
/ar/jazan-airport-transfers/
/en/najran-airport-transfers/
/ar/najran-airport-transfers/
/en/madinah-airport-transfers/
/ar/madinah-airport-transfers/
/en/dammam-airport-transfers/
/ar/dammam-airport-transfers/
/en/jeddah-hotel-transfers/
/ar/jeddah-hotel-transfers/
/en/makkah-hotel-transfers/
/ar/makkah-hotel-transfers/
/en/madinah-hotel-transfers/
/ar/madinah-hotel-transfers/
/en/hotel-transfers/
/ar/hotel-transfers/
/en/ziyarat-transfers/
/ar/ziyarat-transfers/
/en/makkah-ziyarat-transfers/
/ar/makkah-ziyarat-transfers/
/en/madinah-ziyarat-transfers/
/ar/madinah-ziyarat-transfers/
/en/airport-transfers/
/ar/airport-transfers/
/en/city-to-city-transfers/
/ar/city-to-city-transfers/
/en/private-day-trips/
/ar/private-day-trips/
/en/umrah-transfers/
/ar/umrah-transfers/
/en/cross-border-transfers/
/ar/cross-border-transfers/
/en/saudi-arabia-to-bahrain/
/ar/saudi-arabia-to-bahrain/
/en/saudi-arabia-to-uae/
/ar/saudi-arabia-to-uae/
/en/saudi-arabia-to-qatar/
/ar/saudi-arabia-to-qatar/
/en/saudi-arabia-to-kuwait/
/ar/saudi-arabia-to-kuwait/
/en/saudi-arabia-to-oman/
/ar/saudi-arabia-to-oman/
/en/saudi-arabia-to-jordan/
/ar/saudi-arabia-to-jordan/
/en/jeddah-haramain-station-transfers/
/ar/jeddah-haramain-station-transfers/
/en/makkah-haramain-station-transfers/
/ar/makkah-haramain-station-transfers/
/en/madinah-haramain-station-transfers/
/ar/madinah-haramain-station-transfers/
/en/dammam-to-bahrain/
/ar/dammam-to-bahrain/
/en/bahrain-to-dammam/
/ar/bahrain-to-dammam/
/en/dammam-to-kuwait/
/ar/dammam-to-kuwait/
/en/dammam-to-doha/
/ar/dammam-to-doha/
/en/riyadh-to-bahrain/
/ar/riyadh-to-bahrain/
/en/riyadh-to-kuwait/
/ar/riyadh-to-kuwait/
/en/riyadh-to-doha/
/ar/riyadh-to-doha/
/en/doha-to-riyadh/
/ar/doha-to-riyadh/
/en/riyadh-to-dubai/
/ar/riyadh-to-dubai/
/en/dubai-to-riyadh/
/ar/dubai-to-riyadh/
/en/jeddah-to-riyadh/
/ar/jeddah-to-riyadh/
/en/riyadh-to-makkah/
/ar/riyadh-to-makkah/
/en/riyadh-to-madinah/
/ar/riyadh-to-madinah/
/en/jeddah-to-madinah/
/ar/jeddah-to-madinah/
/en/riyadh-to-qassim/
/ar/riyadh-to-qassim/
/en/qassim-to-riyadh/
/ar/qassim-to-riyadh/
```

## 2027-01-02 — 34 URLs

`www.bing.com` → 200 · `api.indexnow.org` → 200

```
/en/flight-cancellation-transfers/
/ar/flight-cancellation-transfers/
/en/airport-transfers/
/ar/airport-transfers/
/en/riyadh-airport-transfers/
/ar/riyadh-airport-transfers/
/en/jeddah-airport-transfers/
/ar/jeddah-airport-transfers/
/en/dammam-airport-transfers/
/ar/dammam-airport-transfers/
/en/madinah-airport-transfers/
/ar/madinah-airport-transfers/
/en/alula-airport-transfers/
/ar/alula-airport-transfers/
/en/abha-airport-transfers/
/ar/abha-airport-transfers/
/en/taif-airport-transfers/
/ar/taif-airport-transfers/
/en/al-ahsa-airport-transfers/
/ar/al-ahsa-airport-transfers/
/en/tabuk-airport-transfers/
/ar/tabuk-airport-transfers/
/en/yanbu-airport-transfers/
/ar/yanbu-airport-transfers/
/en/qassim-airport-transfers/
/ar/qassim-airport-transfers/
/en/jazan-airport-transfers/
/ar/jazan-airport-transfers/
/en/najran-airport-transfers/
/ar/najran-airport-transfers/
/en/dubai-to-riyadh/
/ar/dubai-to-riyadh/
/en/riyadh-to-dubai/
/ar/riyadh-to-dubai/
```

## 2027-01-02 — 44 URLs

`www.bing.com` → 200 · `api.indexnow.org` → 200

```
/ar/abha-airport-transfers/
/ar/airport-transfers/
/ar/al-ahsa-airport-transfers/
/ar/alula-airport-transfers/
/ar/cross-border-transfers/
/ar/dammam-airport-transfers/
/ar/dammam-to-dubai/
/ar/dammam/
/ar/dubai-to-dammam/
/ar/dubai-to-riyadh/
/ar/flight-cancellation-transfers/
/ar/jazan-airport-transfers/
/ar/jeddah-airport-transfers/
/ar/madinah-airport-transfers/
/ar/najran-airport-transfers/
/ar/qassim-airport-transfers/
/ar/riyadh-airport-transfers/
/ar/riyadh-to-dubai/
/ar/saudi-arabia-to-uae/
/ar/tabuk-airport-transfers/
/ar/taif-airport-transfers/
/ar/yanbu-airport-transfers/
/en/abha-airport-transfers/
/en/airport-transfers/
/en/al-ahsa-airport-transfers/
/en/alula-airport-transfers/
/en/cross-border-transfers/
/en/dammam-airport-transfers/
/en/dammam-to-dubai/
/en/dammam/
/en/dubai-to-dammam/
/en/dubai-to-riyadh/
/en/flight-cancellation-transfers/
/en/jazan-airport-transfers/
/en/jeddah-airport-transfers/
/en/madinah-airport-transfers/
/en/najran-airport-transfers/
/en/qassim-airport-transfers/
/en/riyadh-airport-transfers/
/en/riyadh-to-dubai/
/en/saudi-arabia-to-uae/
/en/tabuk-airport-transfers/
/en/taif-airport-transfers/
/en/yanbu-airport-transfers/
```
