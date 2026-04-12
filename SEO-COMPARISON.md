# SEO Comparison: New Site vs. salsaflow.no

**Audit date:** 2026-04-12
**New site:** https://agreeable-bay-059f8f303.1.azurestaticapps.net/
**Live site:** https://salsaflow.no/
**Tool:** Google Lighthouse (mobile), Chrome DevTools, WebFetch

---

## Lighthouse Scores (Mobile)

| Category | New Site (Azure) | Old Site (salsaflow.no) |
|---|---|---|
| SEO | **100** | 100 |
| Accessibility | **100** | 95 |
| Best Practices | **100** | 100 |
| Failed audits | **0** | 2 |

Both score 100 on technical SEO, but the old site has measurable accessibility failures that also impact search ranking signals. The new site passes every audit.

---

## Accessibility Failures on salsaflow.no

The old site fails 2 Lighthouse accessibility audits. The new site fails none.

### 1. Color Contrast (WCAG 2 AA)

White text (`#ffffff`) is placed over gray section backgrounds (`#b1adad`, `#a5a5a5`) throughout the "About Our School" and "Our Main Instructor" sections.

| Element | Actual ratio | Required ratio | Pass? |
|---|---|---|---|
| Body text (14.6px) | 2.22 | 4.5:1 | Fail |
| H2 headings (32px) | 2.22 | 3:1 | Fail |
| H5 sub-headings (21.9px) | 2.22 | 3:1 | Fail |

This makes text difficult or impossible to read for users with low vision, and Google's accessibility scoring reflects it.

### 2. Heading Order (Semantic Structure)

Elementor chose heading levels based on visual size, not document structure. The page skips from H2 directly to H5, and uses H6 elements out of sequence across multiple sections.

Affected elements on the old site:
- `<h5>Professional and experienced instructors</h5>` — appears after an H2, skipping H3 and H4
- Multiple `<h6>` elements in the offers section used where H3 would be correct

This breaks screen reader navigation and is a known Elementor page-builder anti-pattern.

---

## Structured Data / Schema Markup

| Signal | New Site | Old Site |
|---|---|---|
| Schema type | **`DanceSchool`** | `Organization` |
| Founder name | **Daniel Pizarro** | `danielpizarroam` (Instagram handle) |
| Address | **Ebbells gate 1, 0183 Oslo** | Not present |
| Phone | **+47 40 88 28 18** | Not present |
| Email | **daniel@salsaflow.no** | Not present |
| Geo coordinates | **59.9139, 10.7522** | Not present |
| Opening hours | **Tue/Thu 19:00–21:00** | Not present |
| Pricing | **1,000 NOK / 200 NOK drop-in** | Not present |
| AggregateRating | **5.0 stars, 3 reviews** | Not present |
| inLanguage | **`en`, `nb`** | Not specified |

The new site uses the `DanceSchool` schema type — the correct type for Google's local business rich results. `Organization` (used by the old site) is a generic fallback that does not qualify for rich snippets in local search. The old site also identifies the founder by Instagram username rather than their real name, which reduces trust signals.

---

## H1 Tag & Keyword Targeting

| | New Site | Old Site |
|---|---|---|
| H1 | **"Salsakurs i Oslo"** | "SALSAFLOW OSLO" |
| Page language | **Norwegian** | English |

"Salsakurs i Oslo" is the exact phrase people in Norway type into Google. The old site wastes the H1 — the most weighted on-page signal — on the brand name. Using the brand as H1 means the page competes for branded searches only, rather than capturing unbranded local intent ("salsa classes Oslo", "salsakurs Oslo").

The old site is also written in English despite serving a Norwegian-speaking market, which reduces relevance for Norwegian-language queries.

---

## Image Alt Text

| Image | New Site | Old Site |
|---|---|---|
| Hero image | `"Salsa dancers at Salsaflow Oslo"` | `"298a8691"` (filename dump) |
| Class photo | `"Salsa class at Salsaflow Oslo – students dancing together"` | `"Placeholder"` |
| Instructor photo | `"Daniel Pizarro – Hovedinstruktør ved Salsaflow Oslo"` | Not found |
| Other dancer | `"Salsa dancer at Salsaflow Oslo"` | Not found |

The old site's alt texts are either raw filenames or the word "Placeholder". These provide no value to screen readers, appear in Google Image Search results as gibberish, and miss the opportunity to reinforce keyword relevance through image context.

---

## Robots.txt & Sitemap

### Robots.txt

Both sites have valid robots.txt files.

| | New Site | Old Site |
|---|---|---|
| Content | `User-agent: * / Allow: /` | `User-agent: * / Disallow: /wp-admin/` |
| Sitemap reference | `https://salsaflow.no/sitemap.xml` | `https://salsaflow.no/sitemap_index.xml` |

### Sitemap

| | New Site | Old Site |
|---|---|---|
| Format | Single `sitemap.xml` | Sitemap **index** with 4 child sitemaps |
| URLs indexed | 1 (homepage with hreflang) | Multiple, including junk |
| hreflang | `nb` (Norwegian) + `en` | Not present |
| lastmod | 2026-04-07 | 2026-03-17 |
| changefreq | weekly | Not specified |
| Bloat | None | Elementor library templates + `/sample-page/` |

The old site's sitemap submits internal Elementor template pages and WordPress's default `/sample-page/` to Google. These are blank stub pages with no real content. Submitting them wastes crawl budget and can trigger thin-content penalties.

---

## Summary

| Area | New Site | Old Site |
|---|---|---|
| Lighthouse Accessibility | **100** | 95 |
| Color contrast | **Pass** | Fail (ratio: 2.22, need 4.5:1) |
| Heading structure | **Clean H1→H2 hierarchy** | Broken (H2→H5→H6 skips) |
| H1 keyword targeting | **"Salsakurs i Oslo"** | Brand name only |
| Content language | **Norwegian** | English |
| Schema type | **`DanceSchool`** (rich result eligible) | `Organization` (generic) |
| Schema richness | **Full: price, hours, geo, rating** | Name and URL only |
| Image alt text | **Descriptive, keyword-relevant** | Filename / "Placeholder" |
| Sitemap | **Clean, 1 canonical URL with hreflang** | Bloated with Elementor stubs |

The new site achieves a **perfect 100/100/100** score across SEO, Accessibility, and Best Practices with zero audit failures. The old site has color contrast violations, broken heading hierarchy, weak schema markup, English content targeting Norwegian users, and non-descriptive image alt texts — all of which reduce its ability to rank for local salsa-related queries in Oslo.
