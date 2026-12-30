# TDEE Calculator — US-Niche Improvement Report, 30 Dec 2026

**Repo:** khalid1042/Tdee_plan, branch `main`, base HEAD `df89f0b` (Blog 6, 29 Dec 2026).
**Site:** https://tdeecalculater.com/ — US website, USA audience only.
**What this push does:** restores the Mifflin-St Jeor guide, makes every worked example US-first (lb / ft-in), sweeps British spelling to US spelling, adds one US food/life example per blog, adds a US-readers line to the homepage, and removes the redirect that was sending the Mifflin URL to the BMR calculator.
**What this push does NOT do:** deploy to Hostinger, or touch Search Console. A GitHub push alone does NOT change the live site.

## Files changed (22)

| File | Why |
|---|---|
| `js/content.js` | Source of truth: Mifflin guide route added; Blog 2 Ahmed/Sara → James/Emily, Blog 3 Maria → Jessica; all worked examples US-first; "maths" → "math", "centre" → "center"; "3–5 kg" thresholds → "7–11 lb (3–5 kg)"; "80 kg person" → "176 lb (80 kg) person"; one US food example per blog; hub lists the Mifflin guide; `dateModified: 2026-12-30` added to the 7 changed calculator routes; blog `dateModified` → 2026-12-30; top `lastUpdated` → December 30, 2026 |
| `index.html` | Homepage: "personalised" → "personalized"; added "Built for US readers: pounds, feet and inches first, US dietary guidance, no sign-up." under the hero subtitle; worked example "(80 kg, 180 cm)" → "(176 lb / 80 kg, 5 ft 11 in / 180 cm)"; visible + schema dates → 30 Dec 2026 |
| `blog/mifflin-st-jeor-equation/index.html` | NEW (restored guide): 1,436 words, 5 FAQs, FAQPage schema, US-first worked examples, PubMed 2305711 |
| `blog/index.html` | Hub lists the Mifflin guide first; "maths" → "math"; date → 30 Dec 2026 |
| `blog/what-is-tdee-and-how-it-works/index.html` | Worked examples US-first; turkey-sandwich US example; dates → 30 Dec 2026 |
| `blog/how-to-calculate-your-tdee/index.html` | James/Emily, US-first units, Chipotle-bowl example; dates → 30 Dec 2026 |
| `blog/tdee-vs-bmr-difference/index.html` | Jessica, US-first units, soda-swap example; dates → 30 Dec 2026 |
| `blog/how-many-calories-to-lose-weight/index.html` | Omar/Aisha US-first units, Chick-fil-A example; dates → 30 Dec 2026 |
| `blog/how-to-calculate-maintenance-calories/index.html` | Daniel/Priya US-first units, home-cooked-plate example; dates → 30 Dec 2026 |
| `blog/what-is-a-calorie-deficit/index.html` | Sarah/Mark US-first units, latte example; dates → 30 Dec 2026 |
| `bmr-calculator/index.html` | Worked example US-first (176 lb / 80 kg, 5 ft 11 in / 180 cm); dates → 30 Dec 2026 |
| `maintenance-calorie-calculator/index.html` | "maths" → "math", threshold US-first; dates → 30 Dec 2026 |
| `calorie-deficit-calculator/index.html` | Threshold US-first; dates → 30 Dec 2026 |
| `macro-calculator/index.html` | "maths" → "math", "176 lb (80 kg) person"; dates → 30 Dec 2026 |
| `calories-burned-calculator/index.html` | "176 lb (80 kg) person"; dates → 30 Dec 2026 |
| `calibrate-tdee-weight-trends/index.html` | Threshold US-first; dates → 30 Dec 2026 |
| `how-to-use-tdee-calculator/index.html` | "maths" → "math", threshold + worked example US-first; visible date → 30 Dec 2026 |
| `sitemap.xml` | 25 → 26 URLs (Mifflin restored); lastmod 2026-12-30 for the 15 changed pages; untouched pages stay 2026-12-12 |
| `build.js` | Sitemap config: lastmod 2026-12-30 for the 7 changed calculator routes; Mifflin entry added; WebPage schema `dateModified` now uses `routeData.dateModified` instead of the hardcoded 2026-12-12, so future builds stay honest |
| `.htaccess` | Removed `Redirect 301 /blog/mifflin-st-jeor-equation/ /bmr-calculator/` — this redirect was why the Mifflin URL served BMR content |
| `vercel.json` | Removed the same Mifflin → BMR redirect, keeping both files in sync |
| `SEO-GEO-AEO-REPORT-2026-12-30.md` | This report |

## US spelling sweep (verified: 0 left)

| British found | US replacement | Where |
|---|---|---|
| personalised (1×) | personalized | Homepage |
| maths (10×) | math | content.js + 7 generated pages |
| centre (1×) | center | Blog 5 (maintenance) |
| organise / fibre / flavour / behaviour / programme / travelled / grey / kilometres | — | None found anywhere in the repo |

## Unit conversions (all verified by re-reading)

| Before | After | Where |
|---|---|---|
| Ahmed, 32, 82 kg, 178 cm | James, 32, 180 lb (82 kg), 5 ft 10 in (178 cm) | Blog 2 |
| Sara, 28, 65 kg, 165 cm | Emily, 28, 143 lb (65 kg), 5 ft 5 in (165 cm) | Blog 2 |
| Maria, 28, 70 kg, 170 cm | Jessica, 28, 154 lb (70 kg), 5 ft 7 in (170 cm) | Blog 3 |
| Omar, 35, 85 kg, 175 cm | Omar, 35, 187 lb (85 kg), 5 ft 9 in (175 cm) | Blog 4 |
| Aisha, 30, 60 kg, 160 cm | Aisha, 30, 132 lb (60 kg), 5 ft 3 in (160 cm) | Blog 4 |
| Daniel, 40, 90 kg, 182 cm | Daniel, 40, 198 lb (90 kg), 6 ft (182 cm) | Blog 5 |
| Priya, 29, 62 kg, 163 cm | Priya, 29, 137 lb (62 kg), 5 ft 4 in (163 cm) | Blog 5 |
| Sarah, 35, 70 kg, 168 cm | Sarah, 35, 154 lb (70 kg), 5 ft 6 in (168 cm) | Blog 6 |
| Mark, 45, 95 kg, 180 cm | Mark, 45, 209 lb (95 kg), 5 ft 11 in (180 cm) | Blog 6 |
| Man, 80 kg, 180 cm (BMR example) | Man, 176 lb (80 kg), 5 ft 11 in (180 cm) | BMR page, Blog 1, homepage, how-to-use |
| Woman, 65 kg, 165 cm | Woman, 143 lb (65 kg), 5 ft 5 in (165 cm) | BMR page |
| Woman, 68 kg, 165 cm | Woman, 150 lb (68 kg), 5 ft 5 in (165 cm) | Blog 1 |
| "80 kg person" (5×) | "176 lb (80 kg) person" | Macro + calories-burned pages |
| "3–5 kg" weight-change threshold (14×) | "7–11 lb (3–5 kg)" | All guides + calculators |
| "To lose 10 kg (about 22 lb)" | "To lose 22 lb (10 kg)" | Blog 4 |
| "If he loses 10 kg to 80 kg" | "If he loses 22 lb (10 kg) to 176 lb (80 kg)" | Blog 5 |

**Correction to the brief:** the brief's Mifflin example said "180 lb (82 kg), 5 ft 10 in (178 cm) → BMR 1,780". That does not compute: 10×82 + 6.25×178 − 5×30 + 5 = 1,787.5, not 1,780. The guide instead uses the canonical man from the site — 176 lb (80 kg), 5 ft 11 in (180 cm) → BMR 1,780, TDEE 1,780 × 1.55 = 2,759 — and the woman Emily, 145 lb (66 kg), 5 ft 5 in (165 cm), 32 → BMR ≈ 1,370, TDEE ≈ 1,884 at 1.375. All arithmetic was re-run before pushing.

## Date audit (changed pages only; untouched pages stay 2026-12-12)

| Page | Visible "Last updated" | Schema dateModified | Sitemap lastmod |
|---|---|---|---|
| Homepage | Dec 30, 2026 | 2026-12-30 | 2026-12-30 |
| BMR, maintenance, deficit, macro, burned, calibrate calculators | Dec 30, 2026 | 2026-12-30 | 2026-12-30 |
| How-to-use | Dec 30, 2026 | (none — build.js gives this route no schema date) | 2026-12-30 |
| Blog hub | — | 2026-12-30 | 2026-12-30 |
| Blogs 1–6 | Dec 30, 2026 | 2026-12-30 | 2026-12-30 |
| Mifflin guide (restored) | Dec 30, 2026 | 2026-12-30 | 2026-12-30 |
| Surplus, questionnaire, rest-training, about, contact, privacy, terms, disclaimer, cookie, calculators pages | Unchanged (Dec 12, 2026) | Unchanged | 2026-12-12 |

## Verification (all checked by reading, nothing run)

| Check | Result |
|---|---|
| Sitemap URLs | PASS — 26 URLs (25 kept + Mifflin restored), all present, no 404s in repo |
| Calculator test | PASS — js/calculator.js still has Mifflin coefficients (10×, 6.25×, −5×age, +5 / −161) and multipliers 1.2 / 1.375 / 1.55 / 1.725 / 1.9; 30M / 80 kg / 180 cm / moderately active → BMR 1,780, TDEE 2,759 |
| JSON-LD | PASS — parses as valid JSON on all 15 changed generated pages; FAQPage answers match visible FAQ word-for-word on every page (including the new Mifflin page, 5 FAQs); no schema/visible mismatch |
| One H1 per page | PASS — every changed generated page has exactly 1 `<h1>` |
| Duplicates | PASS — 25 route titles, 25 meta descriptions, 25 H1s in content.js, no duplicates. Titles 43–55 chars, metas 138–156 chars (the /blog/ hub meta is 156 chars, 1 over the 155 guideline — pre-existing, not changed) |
| US sweep | PASS — 0 British spellings left in the pushed files; 0 "Ahmed"/"Maria" left; no bare "3–5 kg" outside "7–11 lb (3–5 kg)" |
| AdSense / GA4 / disclaimer | PASS — ca-pub-2638057267027795, G-ESZDYY7BEF and /disclaimer/ links present on homepage, BMR and Mifflin pages |
| No fake credentials | PASS — no "Dr.", "RD", "MD", or "reviewed by a dietitian/doctor" anywhere; author is Khalid Rauf Khan, founder |
| No invented facts | PASS — every number is from the site or a linked source (PubMed 2305711 / 6741850 / 1957828); food examples are labelled "about" and "for example" |

## Deliberately NOT done (and why)

- **Calculator default units NOT switched to Imperial.** The homepage and calculator pages show Metric first with Imperial as the switch, and the pre-filled defaults (175 cm, 75 kg) are metric. Flipping the default without changing the calculator JavaScript would show metric numbers under an Imperial label and compute wrong results. That needs a proper JS change, not a text edit — left for the owner.
- **Calculator tool UI units unchanged.** Table headers like "Morning Weight (kg)" and the calibration lab are the tool's own units, not prose. Changing them would break the tool.
- **No new blog posts.** The 10 US long-tail topics from the Dec 30 pack (Blog 7 surplus due Jan 1, desk-job TDEE, 10,000 steps, protein, women over 40, macros, pound-of-fat rule, etc.) were NOT written here — they are separate blog jobs, one question per page.
- **No llms.txt, no special "AI schema", no HowTo added.** Google needs no extra file or schema for AI Overviews beyond indexed, snippet-eligible pages.
- **No URL changes.** No new slugs, no moved pages, no deleted pages. The only sitemap change is the restored Mifflin URL (26th URL) plus honest lastmod bumps.
- **No deploy, no Search Console.** Those are the owner's manual steps below.

## Manual next steps for the owner

1. **Deploy to Hostinger.** A GitHub push alone does NOT change the live site. Deploy these files — and note: if your deploy runs `node build.js`, it regenerates all pages from `js/content.js`, which now contains every change above, so the result is the same. If your deploy copies the repo files as-is, the generated pages in this push already contain the changes.
2. **Check the live Mifflin URL.** After deploy, open https://tdeecalculater.com/blog/mifflin-st-jeor-equation/ — it must show the guide, NOT redirect to the BMR calculator. (The .htaccess + vercel.json redirects were removed, but clear any Hostinger/server cache if it still redirects.)
3. **Search Console, as khalidraufkhan83@gmail.com:** re-submit `sitemap.xml`, then URL Inspection → Request Indexing for: the restored Mifflin guide, Blogs 2–6, `/calculators/`, `/how-to-use-tdee-calculator/`, `/blog/`. Do NOT request indexing for redirect or alternate-canonical pages.
4. **Do not judge clicks until at least 1 week after indexing** — compare Last 28 days vs the 2 Dec 2026 baseline (12 clicks / 1,179 impressions / 1% CTR / position 20.1), not the last-24-hours view.
5. **Next blog:** Blog 7 "What Is a Calorie Surplus?" is due Fri Jan 1, 2027.

## Honest expectation

This fixes the biggest US-readability gaps, restores the page that carried 10 of 12 clicks, and makes Blogs 2–6 + the Mifflin guide indexable again. It does NOT guarantee rankings, AI Overview citations, or a click number. US long-tail impressions should come first, then clicks, then head-term movement — in that order.
