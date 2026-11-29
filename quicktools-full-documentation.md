# QuickTools — Full Build Documentation

**Site:** `https://quicktools.github.io/`
**Pattern:** one tool per page, flat URL: `quicktools.github.io/<tool-name>/`
**Tools in scope:** 63 (listed in §3, the single registry)
**Model:** WebNotepad. A free tool people can use in under five seconds, wrapped in enough real content to rank, get cited by AI answers, and earn a bookmark.
**Status of this document:** This is the design doc and the build contract. Per the brainstorming skill rule used on this project: read it, correct it, approve it. Nothing gets built from guesses that this document could have settled.

---

## 0. Decisions already made, and decisions this doc makes for you

### Locked by the owner

| Decision | Value |
|---|---|
| Host | GitHub Pages, `quicktools.github.io` |
| URL shape | Flat. `quicktools.github.io/word-counter/` — no category in the URL |
| Tool list | The 63 tools in §3. No additions until Wave 4 ships |
| Page goal | Every page is an SEO page first and a tool second in build order, and a tool first and a page second on screen (see §5) |
| Writing | No AI slop. Rules in §8 are a gate, not a preference |
| Titles/meta | Written for click-through, per the formulas and the per-tool table in §6 |
| Design | Soft neo-brutalism, cute mascot, §9 |
| Structured data | JSON-LD on every page, §7 |
| Site furniture | Real author, real footer, real About/Privacy/Terms, §10 |

### Made in this document (correct any of these and the doc changes, the site does not drift)

1. **Stack: Astro, static output, deployed by GitHub Actions to Pages.** Reason: content must be in the first HTML response (crawlers and most AI agents do not run your JavaScript), Astro ships near-zero JS by default and lets each tool load as an island, and the owner already runs Astro on another site. Vanilla HTML per page was rejected: 63 pages sharing a header, footer, schema and related-tools block will drift within a month without components. A React SPA was rejected outright: JS-only rendering fails the agent-readiness MUST rule (answer in initial HTML) and hurts LCP on cheap phones, which is where a large share of this traffic lives.
2. **One source of truth: `src/data/tools.json`.** Every tool's slug, name, category, primary keyword, title, meta, difficulty and wave live there once. Homepage cards, category hubs, sitemap, related-tools blocks, `llms.txt` and the OG-image list are all generated from it. A tool that is not in the registry does not exist on the site.
3. **Categories exist as hubs and breadcrumbs, not as URLs.** Six hubs (§4). The flat URL stays as locked; topical depth comes from hub pages, internal links and breadcrumbs instead.
4. **Local-first is the product promise and the headline trust claim:** files and text are processed in the visitor's browser and never uploaded. This is true for 60 of 63 tools by design, it must stay true, and every file tool says it in plain words near the upload area. The three exceptions are named in §12.
5. **Mascot: Pip.** A small round wrench with legs. Spec in §9.4. The name and the shape are proposals in this doc; once approved they are frozen in an asset sheet and never redrawn freehand per page.
6. **Author of record: one real person, named, with a photo and a public profile link.** Placeholder in §10.2 is `Harsha Zoysa` (the name used on the owner's other sites). No invented credentials, no "team of experts", no fake reviewer. Health and money pages get source citations instead of borrowed authority (§8.7).
7. **Known risk, recorded once:** GitHub Pages terms say Pages is not for running an online business or a site whose primary purpose is facilitating commercial transactions. QuickTools is a free tool site with no checkout, no accounts and no paid tier, which is the use Pages is built for. If the site later adds heavy ad/affiliate monetisation as its primary purpose, move it to a custom domain on Cloudflare Pages or Vercel at that point. Do not let that future decision block this build.

---

## 1. What this site is, in one paragraph a new builder can trust

QuickTools is a toolbox, not a blog with tools attached. Someone lands from Google with a job already in mind ("count the words in this essay", "work out the EMI on this loan"), the tool sits at the top of the page and works without signup, and the writing underneath answers the next questions they were going to type: the formula, a worked example with real numbers, the limits, the mistakes people make. That writing is why the page ranks next month instead of only today, and it is the part competitors skip. Pages that are only a tool get copied in a weekend. Pages that are only text get outranked by a tool. This site ships both, on every URL, or the URL does not ship.

**Success, stated plainly:** Wave 1 indexed and getting impressions in Search Console within 30 days; three tools in Google's top 10 within 90 days; returning visitors (bookmarks, direct traffic) visible in analytics by month three. Traffic claims beyond that are not made in this doc because no keyword volume has been verified yet (§6.8 sets the verification step that comes before Wave 3 spending).

**Non-goals:** no user accounts, no saving user data server-side, no AI-API tools (paraphraser, AI writer, background remover by remote API), no blog for its own sake, no news, no pages for keywords no tool serves.

---

## 2. Technical architecture

### 2.1 Repo layout

```
quicktools/
  .github/workflows/deploy.yml      # build + deploy to Pages on push to main
  public/
    favicon.svg  favicon-32.png  apple-touch-icon.png
    robots.txt
    llms.txt                        # generated at build, see §7.6
    og/                             # one OG image per tool, generated, §9.6
    mascot/                         # Pip asset sheet, SVG + PNG exports
  src/
    data/tools.json                 # THE registry, §3
    layouts/Base.astro              # head, meta, schema slots, header, footer
    layouts/ToolPage.astro          # the §5 anatomy, used by every tool
    components/
      Header.astro  Footer.astro  Breadcrumbs.astro
      ToolCard.astro  RelatedTools.astro  Faq.astro
      AnswerBlock.astro  WorkedExample.astro  MascotSpot.astro
    tools/                          # one interactive island per tool
      word-counter/  index.astro (content) + tool.ts (logic) + tool.test.ts
      ... x63
    pages/
      index.astro                   # homepage, §10.1
      [category].astro              # 6 hub pages, generated from registry
      about.astro privacy.astro terms.astro contact.astro 404.astro
      sitemap.xml.ts                # generated from registry
  tests/                            # logic tests + page gate script, §13
```

Rules that keep this from becoming a ball of mud (Matt Pocock skills, applied):

- **Deep modules, small interfaces.** Each tool's logic is one module with a plain interface: inputs in, result out, no DOM inside `tool.ts`. The page wires DOM to logic. Logic is unit-tested without a browser; the page is tested by the gate in §13.
- **Shared language.** The registry's words are the site's words: a tool's `name` in `tools.json` is its H1 stem, its card label, its breadcrumb and its schema name. No page invents a synonym. Synonyms live in the body copy where search needs them, never in the labels.
- **Small steps, feedback first.** One tool per pull request. Test written before or with the logic. A tool merges only when §13's gate passes on its built page.

### 2.2 Build and deploy (GitHub Pages)

- Astro `output: 'static'`, `site: 'https://quicktools.github.io'` in `astro.config`.
- Deploy with the official Pages flow: `actions/configure-pages`, `actions/upload-pages-artifact` (path `dist`), `actions/deploy-pages`, triggered on push to `main`. No `gh-pages` branch, no committed `dist`.
- Every page URL ends with a trailing slash and the canonical tag matches it exactly. GitHub Pages serves `dist/word-counter/index.html` at `/word-counter/`; links never point at `.html`.
- 404: `dist/404.html` is served by Pages for unknown paths. It must be a real page (search box, popular tools), and it must return with the site's layout, not a bare default.
- Repo stays public (Pages on the free plan needs it, and public source fits a free-tools site). No secrets, tokens or analytics keys beyond a public measurement ID go in the repo.
- Size discipline: published site stays well under the 1 GB Pages limit because all processing is client-side and no user files are stored. Build timeout is 10 minutes on Pages deploys via Actions the practical limit is the workflow's own; keep the full build under 3 minutes locally (measured in CI) so iteration stays fast.

### 2.3 Performance budgets (hard numbers, checked in §13)

| Budget | Limit |
|---|---|
| LCP (mobile, mid-tier Android profile) | under 2.5 s, target under 1.8 s |
| INP | under 200 ms |
| CLS | under 0.1, target 0 (reserve space for the tool result area) |
| HTML per tool page | under 60 KB before compression |
| CSS (shared, cached) | under 30 KB compressed |
| JS on a text/calculator tool page | under 35 KB compressed, tool island only |
| JS on a file tool page (PDF/image/GIF) | library loads lazily, only after the user picks a file; first load stays under 50 KB |
| Fonts | 2 families max in use at once per page, `font-display: swap`, self-hosted woff2 subsets |
| Images above the fold | the mascot spot illustration only, under 25 KB, or none |

No page loads a library "just in case". PDF, GIF and OCR-class libraries (`pdf-lib`, `pdfjs-dist`, `gif.js`/ffmpeg.wasm where used) are dynamic imports behind the file input. A visitor who never touches the tool never downloads the library.

### 2.4 Browser and device support

Current and previous major versions of Chrome, Edge, Firefox, Safari (desktop and mobile). Every tool must work with a keyboard alone and on a 360 px wide screen. Tools that depend on an API missing in an older browser (for example `showSaveFilePicker`) fall back to a normal download link; the fallback is part of the tool, not an error page.

### 2.5 Privacy and data handling (technical side)

- Text and files are processed in memory in the tab. Nothing is sent to a server because there is no server.
- The notepad and diary-class tools store content in `localStorage` on the visitor's device only, and the page says so in one sentence next to the tool.
- Analytics (§11) records events (`tool_used`, `tool_completed`, `copy_result`, `download_result`) with the tool slug only. Never the user's text, file names, numbers or results. This is a code rule, reviewed in every tool PR.
- No cookies set by the site itself. If an analytics or ads provider later sets cookies, a consent banner ships in the same PR as that provider, not before and not after.

---

## 3. The tool registry — all 63 tools

Categories (hub slugs): **Text** (`/text-tools/`), **Files & Images** (`/file-tools/`), **Money** (`/money-calculators/`), **Health, Date & Time** (`/date-time-calculators/`), **Converters** (`/converters/`), **Generators & Fun** (`/generators/`). Hub URLs are the one exception to the flat rule: a hub is a listing page, not a tool.

Difficulty: **S** = pure JS, half a day or less. **M** = real logic, edge cases, tests matter. **L** = heavy client library or fiddly UX (PDF, GIF, canvas drawing).
Wave = build order in §14. YMYL = page carries the §8.7 disclaimer and source rules.

### Text (`/text-tools/`)

| # | Tool | Slug | Diff | Wave | Notes |
|---|---|---|---|---|---|
| 1 | Online Notepad | `online-notepad` | M | 1 | localStorage, multiple notes, export .txt/.html. The flagship; model the page on it |
| 2 | Word Counter | `word-counter` | S | 1 | words/chars/sentences/paragraphs/reading time, keyword density as a secondary panel |
| 3 | Character Counter | `character-counter` | S | 1 | with/without spaces; presets for X (280), Instagram, meta title (60) / description (160) |
| 4 | Case Converter | `case-converter` | S | 1 | UPPER, lower, Title, Sentence, aLtErNaTiNg, copy button |
| 5 | Find & Replace Online | `find-and-replace` | S | 2 | regex toggle with a plain-English warning, count of replacements shown |
| 6 | Lorem Ipsum Generator | `lorem-ipsum-generator` | S | 2 | paragraphs/sentences/words, copy + download |
| 7 | Sentence / Paragraph Counter | `sentence-counter` | S | 2 | one registry entry; H1 and title target "Sentence Counter", paragraph count is a panel, not a second page (cannibalisation rule, §6.5) |

### Files & Images (`/file-tools/`)

| # | Tool | Slug | Diff | Wave | Notes |
|---|---|---|---|---|---|
| 8 | Compress PDF | `compress-pdf` | L | 3 | pdf-lib based re-save + image downscale; state the honest limit: browser compression is modest vs server tools |
| 9 | JPG to PDF | `jpg-to-pdf` | M | 3 | multiple images, page size/orientation/margin controls |
| 10 | PDF to JPG | `pdf-to-jpg` | L | 3 | pdf.js render per page, DPI choice, zip download for multi-page |
| 11 | Rotate PDF | `rotate-pdf` | M | 3 | per-page thumbnails, 90/180/270 |
| 12 | Color Picker From Image | `color-picker-from-image` | M | 2 | canvas sampling, HEX/RGB/HSL output, palette of dominant colours |
| 13 | Favicon Generator | `favicon-generator` | M | 2 | upload or draw a letter; exports the full icon set + the HTML snippet |
| 14 | YouTube Thumbnail Downloader | `youtube-thumbnail-downloader` | S | 2 | paste URL/ID, show maxres/hq/sd sizes that actually exist, no fake buttons for missing sizes |
| 15 | GIF Maker From Video | `gif-maker` | L | 4 | ffmpeg.wasm lazy-loaded; trim, width, fps; warn on large files before processing |

### Money (`/money-calculators/`) — all YMYL

| # | Tool | Slug | Diff | Wave | Notes |
|---|---|---|---|---|---|
| 16 | Percentage Calculator | `percentage-calculator` | S | 1 | three modes on one page: X% of Y, X is what % of Y, % change. One page, three intents, no separate doorway pages |
| 17 | EMI / Loan Calculator | `loan-calculator` | M | 1 | H1 targets "Loan Calculator"; EMI is the lead panel and the word EMI stays in title/heads for IN/UK searchers. Amortisation table included |
| 18 | Mortgage Calculator | `mortgage-calculator` | M | 2 | principal+interest, tax/insurance optional fields, monthly breakdown |
| 19 | Compound Interest Calculator | `compound-interest-calculator` | M | 2 | compounding frequency, regular deposits, year-by-year table |
| 20 | Salary to Hourly Converter | `salary-to-hourly-calculator` | S | 2 | both directions; hours/week and weeks/year editable, defaults stated (40 / 52) |
| 21 | Tip Calculator | `tip-calculator` | S | 1 | bill split, round-up toggle |
| 22 | Discount / Sale Price Calculator | `discount-calculator` | S | 1 | % off, stacked discount, tax after discount optional |
| 23 | GST / VAT / Sales Tax Calculator | `tax-calculator` | M | 2 | add or remove tax, rate presets by country as data, user can override any rate. One page; country pages are doorway pages and are banned (§6.5) |
| 24 | Savings Goal / Retirement Calculator | `savings-goal-calculator` | M | 3 | goal + monthly deposit mode leads (it is the everyday job); retirement projection is a second mode on the same page |
| 25 | Break-Even Calculator | `break-even-calculator` | M | 3 | fixed/variable costs, units + revenue break-even, small chart |

### Health, Date & Time (`/date-time-calculators/`) — health rows are YMYL

| # | Tool | Slug | Diff | Wave | Notes |
|---|---|---|---|---|---|
| 26 | BMI Calculator | `bmi-calculator` | S | 1 | metric + imperial, WHO bands cited, no diagnosis language |
| 27 | Calorie / TDEE Calculator | `calorie-calculator` | M | 2 | Mifflin-St Jeor, activity levels defined in words, maintenance + cut/bulk ranges |
| 28 | Pregnancy Due Date Calculator | `due-date-calculator` | M | 3 | LMP + cycle length, Naegele's rule stated, conception/ultrasound modes |
| 29 | Ovulation Calculator | `ovulation-calculator` | M | 3 | fertile window shown as a range, uncertainty stated in the result itself |
| 30 | Age Calculator | `age-calculator` | S | 1 | years/months/days + total days, next birthday countdown |
| 31 | Date Difference Calculator | `date-difference-calculator` | S | 2 | days/weeks/months between dates, include/exclude end date toggle |
| 32 | Days Until / Countdown Creator | `days-until-calculator` | M | 2 | "days until Christmas" type presets as in-page links to prefilled states, not separate thin pages |
| 33 | Time Zone Converter | `time-zone-converter` | M | 2 | uses the browser's IANA tz database; city search; DST note where relevant |
| 34 | Online Timer / Stopwatch | `online-timer` | M | 1 | one page, two tabs (countdown timer with alarm, stopwatch with laps). Title targets the timer; stopwatch is fully served on the same page |
| 35 | Pomodoro Timer | `pomodoro-timer` | M | 2 | 25/5 default, custom lengths, session dots, sound optional and off by default |

### Converters (`/converters/`)

| # | Tool | Slug | Diff | Wave | Notes |
|---|---|---|---|---|---|
| 36 | Universal Unit Converter | `unit-converter` | M | 1 | length/weight/temp/volume/area/speed/data in one interface; this page is the hub the specific converters link up to |
| 37 | Celsius to Fahrenheit Converter | `celsius-to-fahrenheit` | S | 2 | both directions on one page; a conversion table for common values is the content that ranks |
| 38 | Kg to Lbs Converter | `kg-to-lbs` | S | 2 | both directions; table for 40–120 kg (the gym/health range people actually search) |
| 39 | Miles to Km Converter | `miles-to-km` | S | 2 | both directions; race distances table (5K, 10K, half, marathon) |
| 40 | Number to Words Converter | `number-to-words` | M | 3 | currency mode (dollars/rupees as data), cheque-writing example in copy |
| 41 | Roman Numeral Converter | `roman-numeral-converter` | S | 3 | both directions, 1–3999 range stated, date example (years) |
| 42 | Binary to Text Converter | `binary-converter` | M | 3 | binary/hex/text three-way; title targets "Binary to Text Converter", page serves all three |
| 43 | Cooking Measurement Converter | `cooking-converter` | M | 3 | cups to grams by ingredient (ingredient density is the whole point; a generic volume converter gets this wrong and the copy must say why) |
| 44 | Time Duration Converter | `time-duration-converter` | S | 3 | minutes/hours/days/seconds, plus add/subtract durations mode |

### Generators & Fun (`/generators/`)

| # | Tool | Slug | Diff | Wave | Notes |
|---|---|---|---|---|---|
| 45 | JSON Formatter / Validator | `json-formatter` | M | 1 | format/minify/validate, error line highlighted, tree view secondary. Developers link to tools they trust; this is a backlink asset |
| 46 | Base64 Encoder / Decoder | `base64-encoder-decoder` | S | 2 | text + file modes, URL-safe toggle |
| 47 | URL Encoder / Decoder | `url-encoder-decoder` | S | 2 | encodeURIComponent vs full-URL mode explained in one line |
| 48 | Password Generator | `password-generator` | M | 1 | crypto.getRandomValues only (never Math.random — this is a P0 rule, §12), strength meter, memorable mode |
| 49 | UUID Generator | `uuid-generator` | S | 2 | v4 bulk generation, copy all |
| 50 | Hash Generator (MD5 / SHA) | `hash-generator` | M | 3 | SHA-1/256/512 via SubtleCrypto; MD5 via a small library with a "not for passwords" note, because MD5's weakness is the fact people need |
| 51 | Random Number Generator | `random-number-generator` | S | 1 | range, count, no duplicates toggle, crypto-grade randomness |
| 52 | Dice Roller / Coin Flip | `dice-roller` | M | 2 | one page: dice (d4–d100, multiple) leads, coin flip is a full second tool on the same page. Title targets "Dice Roller" |
| 53 | Username Generator | `username-generator` | M | 4 | style banks (gaming/cool/professional), availability is NOT checked and the page must not imply it is |
| 54 | Online Whiteboard / Drawing Pad | `online-whiteboard` | M | 4 | canvas, pen/eraser/shapes, export PNG. No collaboration (no server); do not promise it |
| 55 | Typing Speed Test | `typing-speed-test` | M | 4 | WPM + accuracy, 30/60/120 s, real passages, results breakdown |
| 56 | QR Code Generator | `qr-code-generator` | M | 1 | URL/text/WiFi/vCard types, size + colour, PNG/SVG download. WiFi type is the one people come back for |
| 57 | Business Name Generator | `business-name-generator` | M | 4 | keyword + industry word banks; no availability claims for domains/trademarks |
| 58 | Fancy Text Generator | `fancy-text-generator` | M | 2 | Unicode styles, tap-to-copy per style, works for Instagram/TikTok bios |
| 59 | Hashtag Generator | `hashtag-generator` | M | 4 | keyword-based sets, copy block; copy must not promise reach or growth |
| 60 | Signature Generator | `signature-generator` | M | 3 | draw or type (script fonts), transparent PNG download |
| 61 | Barcode Generator | `barcode-generator` | M | 3 | CODE128/EAN-13/UPC with validation; invalid check digits are rejected with a reason |
| 62 | Email Signature Generator | `email-signature-generator` | M | 4 | live preview, copy-as-rich-HTML button, Gmail/Outlook install steps in copy |
| 63 | Wheel of Names / Random Picker | `wheel-of-names` | M | 2 | paste names, spin animation, winner removal; sound off by default |

### Registry fields (every row above becomes one object)

```json
{
  "slug": "word-counter",
  "name": "Word Counter",
  "category": "text-tools",
  "primaryKeyword": "word counter",
  "title": "Word Counter — Count Words, Characters & Sentences Free",
  "meta": "…150–160 chars, §6.3…",
  "difficulty": "S",
  "wave": 1,
  "ymyl": false,
  "related": ["character-counter", "sentence-counter", "online-notepad"],
  "formula": null,
  "updated": "2026-11-29"
}
```

`related` is hand-picked, 4–6 tools, same category first, one bridge to a neighbouring category allowed. It is never auto-filled with "latest tools".

---

## 4. Site architecture and internal linking

```
Home (/)
├─ Text Tools (/text-tools/)            → 7 tools
├─ File & Image Tools (/file-tools/)    → 8 tools
├─ Money Calculators (/money-calculators/) → 10 tools
├─ Health, Date & Time (/date-time-calculators/) → 10 tools
├─ Converters (/converters/)            → 9 tools
├─ Generators & Fun (/generators/)      → 19 tools
├─ About  ├─ Privacy  ├─ Terms  ├─ Contact  └─ 404
```

Linking rules (from the internal-linking skill pattern: fix orphans, link money pages from the body, not only from nav):

1. Every tool page links to: its hub (breadcrumb + one body link), 4–6 related tools (cards at the foot of the content, plus 2 of them linked inside body sentences where the reader's next job is genuinely that tool), and the universal converter / notepad where relevant.
2. Every hub links to every tool it owns, with a one-line description written for that hub. Hubs also carry 300–500 words of real category copy (what people use these for, which tool for which job, a small comparison table where a choice exists). A hub that is only a grid of cards is a thin page and does not ship.
3. Homepage links to all 6 hubs and to the 12 Wave 1 tools as "Most used". No tool is more than 2 clicks from home. Zero orphans: the build gate (§13) walks the link graph from `/` and fails on any unreachable tool page.
4. Anchor text is the tool's registry name or the reader's job ("count the words in your essay"), never "click here", never keyword-stuffed variations rotated for SEO. One page, one name, everywhere.
5. Footer links (§10.3) are the safety net, not the strategy: hubs, the top 8 tools, About/Privacy/Terms/Contact, and the `llms.txt` link (§7.6).

---

## 5. The tool page anatomy (every page, same order)

This is the claude-blog "answer-first" shape adapted for tools, plus the ai-seo extractability rules. The order is fixed so readers and crawlers learn the site once.

| # | Block | Rules |
|---|---|---|
| 1 | Breadcrumbs | Home / Hub / Tool. Schema in §7 |
| 2 | H1 + one-line promise | H1 = tool name + the job in plain words ("Word Counter"). Under it, one sentence: what it does, that it is free, that nothing is uploaded where that applies. One hard fact belongs on this screen (design-taste rule): a number, a limit, a standard ("Counts words, characters and reading time. Your text never leaves this tab.") |
| 3 | **The tool** | Above the fold on mobile and desktop. Working on arrival, no "scroll to start", no signup wall, no cookie banner covering it. The result area has reserved height so the page does not jump (CLS budget) |
| 4 | Answer block | 40–60 words directly under the tool: the definition / formula / direct answer an AI engine or a featured snippet can lift whole. Written as a self-contained statement with the tool name in it (§7.1) |
| 5 | How to use it | 3–5 numbered steps, each one line, verbs first. This feeds the HowTo schema; the schema steps and the visible steps are the same text |
| 6 | Worked example | A real input run through the tool with the real output, shown in a bordered example box with the mascot spot (§9.4). Calculators: full numbers. Text tools: a real paragraph. Converters: a table of common values. An example with round fake numbers ("$100 at 10%") reads as filler; use the numbers a real visitor brings (a £/$ loan amount people actually borrow, a 650-word essay) |
| 7 | Formula / how it works | Where one exists: the formula in plain text and in words, each symbol defined, one line on where the formula comes from (standard, law, published equation) with a link to the source on money/health pages |
| 8 | When it is not enough / limits | One short block, honestly headed ("What this calculator leaves out"). Taxes a mortgage calc ignores, why browser PDF compression is weaker, why an ovulation window is an estimate. This block earns trust and backlinks; competitors omit it |
| 9 | Common mistakes | 2–4 short items, each a mistake and the fix in one or two sentences. Skip this block only when a tool genuinely has none |
| 10 | Related tools | 4–6 cards from the registry `related` field |
| 11 | FAQ | Exactly 5 questions (§8.5), phrased the way people type them, answers 50–100 words, first sentence is the whole answer |
| 12 | Author + updated line | "Written by [Author], last updated [date]." Date updates only when content actually changed |
| 13 | Footer | §10.3 |

**Word count:** body copy (blocks 4–11, excluding the tool) targets **700–1,200 words** for calculators and file tools, **500–900** for simple text/generator tools. These are floors for substance, not padding targets: every paragraph must add a fact, an example, a limit or a decision the reader did not have two paragraphs earlier (humanizer rule: a sentence that adds nothing gets cut, even if the page then runs short; a short correct page beats a long empty one — if a simple tool cannot honestly reach the floor, ship it shorter and note the exception in the PR).

**What never appears on a tool page:** a blog-style intro ("In today's digital world…"), a history of the concept longer than two sentences, a comparison against named competitors, popups, email capture, auto-playing sound, ads above the tool.

---

## 6. SEO system

### 6.1 One page owns one keyword

The registry's `primaryKeyword` is the only head term that page targets. Titles, H1 and hub copy across the site respect the map: the sentence counter page does not chase "paragraph counter" with its own URL, the tax page does not spawn country clones, the loan page owns both "loan calculator" and "EMI calculator" because searchers mean the same job and one strong page beats two thin ones. This is the no-cannibalisation rule the owner runs on his other sites, applied here without exception. New keyword ideas go in a parking list in the repo (`seo/parking-list.md`), never straight into a new page.

### 6.2 Title formula (high-CTR, no clickbait)

```
[Tool Name] — [the job or the number it gives you] | Free, No Sign-Up
```

Rules:
- 50–60 characters where the tool name allows; the tool name comes first (it is the query).
- One concrete hook per title, chosen from what is true: the outputs it gives ("Count Words, Characters & Sentences"), the speed ("Instant"), the privacy fact ("Nothing Uploaded"), the modes ("Add or Remove Tax").
- "Free" earns its place (these queries carry it); "No Sign-Up" is used on Wave 1 titles and kept only where Search Console shows it winning.
- Banned in titles: "Best", "Ultimate", "Complete Guide", "#1", "Online Tool You Need", exclamation marks, the year unless the thing changes yearly (tax rates: allowed, and then it must actually be updated yearly).
- Title and H1 are close but not identical: H1 can be shorter and warmer; the title carries the search phrasing.

### 6.3 Meta description formula

150–160 characters, one sentence plus a short second sentence, written like an answer, not an ad:

```
Count words, characters, sentences and reading time in any text. Paste and see the count as you type. Free, no sign-up, your text stays in your browser.
```

Rules: name the outputs, name the friction removed (free / no sign-up / no upload), no keyword repetition, no "welcome to", no emojis in meta (they waste characters and read as spam on tools), every meta unique (the gate checks duplicates across the registry).

### 6.4 Headings and on-page

- One H1. H2s are the §5 block names phrased as the reader's question or job where natural ("How to count words in a document", "EMI formula"). H3s inside blocks only. No heading skips a level.
- The primary keyword appears in: title, H1, first 100 words, one H2, the URL. That is enough. Keyword density is not a target and stuffing actively reduces AI citation (Princeton GEO study, cited in the ai-seo skill: keyword stuffing −10%).
- Images: one OG image per tool (§9.6), the mascot spot in the example block, screenshots only where a step is hard to describe. Every image has alt text that describes it for someone who cannot see it; alt text is not a keyword slot.
- Canonical: self-referencing, absolute, trailing slash. No `noindex` anywhere except the 404. Pages are in the sitemap from the day they ship.

### 6.5 Banned page patterns (doorway / scaled-content traps)

- No per-value pages ("100 kg to lbs", "days until [every holiday]") — presets live inside the owning tool as prefilled states.
- No per-country, per-currency or per-city clones of a calculator.
- No spun variants of a tool page with swapped synonyms.
- No programmatic blog posts around the tools. Supporting articles are allowed later only when Search Console shows a real question cluster the tool page cannot answer, one article per cluster, written to the same §8 rules, and approved one by one. No auto-publishing, ever.

### 6.6 Technical SEO checklist (build-time, gate-enforced)

`robots.txt` allows all crawlers including AI search bots (named stance in §7.6), sitemap generated from the registry and referenced in robots.txt, HTTPS everywhere (Pages default), no redirect chains, semantic HTML (`main`, `nav`, `article`, `button`, labelled controls — agents and screen readers use the same tree), valid HTML, titles/metas/H1 unique site-wide (gate), internal link graph with zero orphans (gate), Core Web Vitals inside §2.3 budgets (gate on the built page).

### 6.7 AI search (GEO) layer — from the ai-seo skill

- Answer blocks of 40–60 words, self-contained, tool name included (§5 block 4).
- Statistics and formulas carry sources and dates; on money/health pages the source is the standard or regulator, linked.
- FAQ answers work lifted whole: first sentence complete, no "as mentioned above".
- Headings match how people phrase questions to an assistant, not only how they type into Google.
- Test monthly: run the top 20 tool queries through ChatGPT, Perplexity and Google AI Overviews, log cited/not cited and who was cited (3 runs each; one run is an anecdote). The log lives in `seo/ai-visibility-log.md`. Fixes go to the owning page's answer block first.
- Do not write separate "for AI" content and do not chunk pages into AI-bait fragments; the same page serves people and engines (Google's stated position, and the skill's first What-NOT-to-do rule).

### 6.8 Keyword verification step (before Wave 3)

The tool list came from proven categories, not from verified per-keyword data. Before Wave 3 build time is spent: run all 63 primary keywords (plus the obvious variants the registry folded in, e.g. "emi calculator", "paragraph counter") through Google Keyword Planner (US + UK + IN, these tools skew global-English) and one KD source (Ahrefs/Semrush free tiers or DataForSEO via the seo-skills workflows). Record volume band and KD in the registry. A tool whose keyword shows near-zero demand drops to a parking note, it does not get built on hope; a variant with surprise demand can be promoted a wave. This step exists because the owner's earlier boring-tool dataset used modelled estimates, and this doc does not repeat that mistake.

---

## 7. Structured data (JSON-LD) — proper schemas, no decoration

Schema helps engines parse the page; it is not a ranking trick and no lift is promised from it. Rules: schema describes what is visibly on the page (steps match visible steps, FAQ matches visible FAQ, ratings are never marked up because there are no reviews), one `@graph` per page, validated in the gate (§13) with the Rich Results test on one page per wave by hand.

### 7.1 Every tool page carries, in one graph

- `WebApplication` (subtype of `SoftwareApplication`): `name`, `url`, `applicationCategory: "UtilitiesApplication"`, `operatingSystem: "Any (browser)"`, `offers: { @type: Offer, price: "0", priceCurrency: "USD" }`, `author` → the Person in §7.3. Free is a fact here, stated once, accurately.
- `HowTo`: the §5 block 5 steps, verbatim.
- `FAQPage`: the 5 visible FAQs, verbatim.
- `BreadcrumbList`: Home → Hub → Tool, matching the visible breadcrumbs.

Template (word counter shown; the builder generates this from the registry + page content, never hand-copies it per page):

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      "@id": "https://quicktools.github.io/word-counter/#app",
      "name": "Word Counter",
      "url": "https://quicktools.github.io/word-counter/",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      "author": { "@id": "https://quicktools.github.io/about/#author" }
    },
    {
      "@type": "HowTo",
      "name": "How to count words in a text",
      "step": [
        { "@type": "HowToStep", "position": 1, "text": "Paste or type your text into the box." },
        { "@type": "HowToStep", "position": 2, "text": "Read the word, character and sentence counts as they update." },
        { "@type": "HowToStep", "position": 3, "text": "Copy the count you need, or download the text as a file." }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Does this word counter save my text?",
          "acceptedAnswer": { "@type": "Answer", "text": "No. Counting happens in your browser tab and the text is gone when you close it…" } }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://quicktools.github.io/" },
        { "@type": "ListItem", "position": 2, "name": "Text Tools", "item": "https://quicktools.github.io/text-tools/" },
        { "@type": "ListItem", "position": 3, "name": "Word Counter", "item": "https://quicktools.github.io/word-counter/" }
      ]
    }
  ]
}
</script>
```

### 7.2 Homepage and hubs

Homepage: `WebSite` (with `potentialAction: SearchAction` pointing at the on-site search URL — only because the site has a real search box; if search is cut, the SearchAction goes too) + `Organization` (name QuickTools, logo, sameAs links to the GitHub repo and the author's public profile). Hubs: `CollectionPage` + `ItemList` of their tools in registry order.

### 7.3 Author entity

One `Person` node defined once on `/about/` (`@id …/about/#author`): real name, real photo, one-line role ("Founder and editor, QuickTools"), `sameAs` to a real public profile (LinkedIn/GitHub). Tool pages reference the `@id`; they do not restate a bio. No `Review`, no `AggregateRating`, no invented `alumniOf`/`hasCredential`.

### 7.4 Head meta, every page (the full set, no page ships with less)

```html
<title>…§6.2…</title>
<meta name="description" content="…§6.3…">
<link rel="canonical" href="https://quicktools.github.io/<slug>/">
<meta name="robots" content="index, follow">
<meta property="og:type" content="website">
<meta property="og:site_name" content="QuickTools">
<meta property="og:title" content="…title without the brand suffix…">
<meta property="og:description" content="…same as meta description…">
<meta property="og:url" content="https://quicktools.github.io/<slug>/">
<meta property="og:image" content="https://quicktools.github.io/og/<slug>.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#FFF6E9">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<html lang="en">
```

Plus `<meta name="page-type" content="software">` and `<meta name="site-kind" content="software">` (design-taste convention; QuickTools is a software site, so tech treatment in §9 is legitimate).

### 7.5 Sitemap

Generated at build from the registry + static pages. `lastmod` = the registry `updated` date for that tool, the real change date for static pages. No page enters the sitemap before it is live and linked.

### 7.6 Agent-readiness files (ai-seo skill, agent-readiness reference)

- `robots.txt`: one wildcard group allowing everything, `Sitemap:` line included. AI crawlers are not blocked by name; training vs search is not split on this site because the content is free tools whose spread is the goal.
- `/llms.txt` at the root, generated from the registry: what QuickTools is in three lines, then every hub and tool with a one-line description and URL. Linked from the footer and from `<link rel="alternate" type="text/plain" href="/llms.txt">` in the head sitewide (86–100% of agent visits to discovery files arrive via a link; an unlinked file is an unfetched file).
- Content lives in the initial HTML on every page (Astro static does this by default; a tool page whose explanatory copy is injected by JS fails the gate).
- Real HTTP status codes: Pages serves real 404s; there is no SPA fallback rewriting unknown paths to 200.

---

## 8. Writing guidelines — the no-slop content system

These rules merge the owner's three installed writing skills (anti-ai-slop-writing v2, humanizer v3.1, no-ai-slop) with the claude-blog delivery gates and the seo-skills `unslop-seo` pattern (answer in the first 40 words, claims grounded in real facts, 20 AI patterns stripped). They apply to every word on the site: tool copy, hubs, About, FAQ answers, button labels, error messages.

### 8.1 Voice

Plain, quick, a little dry. QuickTools talks like a person who uses these tools at work and got tired of sites that make you sign up to count words. Contractions are normal. Sentences vary: a four-word sentence can sit next to a thirty-word one, and three same-length sentences in a row is a rewrite trigger. The reader is busy and competent; never explain what a percentage is to someone calculating one, never sell the tool back to a person already using it.

### 8.2 Banned words and phrases (gate-checked, from the banned list)

Never on the site: delve, tapestry, landscape (figurative), testament, vibrant, pivotal, crucial, intricate, meticulous, bolster, garner, underscore (verb), interplay, multifaceted, foster, leverage (verb), utilize (say *use*), commence (say *start*), facilitate, paramount, groundbreaking, cutting-edge, game-changing, transformative, revolutionize, seamless, robust (outside a real engineering claim), comprehensive (about our own pages), harnessing, spearheading, showcasing, highlighting, emphasizing, enhancing, unprecedented, remarkable, stunning, profound, synergy, pain points, "moving forward", "rest assured", "it goes without saying".

Banned phrases and openers: "In today's…", "It's worth noting…", "It's important to note…", "Let's dive in", "At its core…", "In the realm of…", "When it comes to…", "Not just X, but Y", "Whether you're a X or a Y…", "At the end of the day…", "The bottom line is…", "Here's the thing…", "Without further ado…", "In a nutshell…", "Unlock the power of…", "Elevate your…", "Streamline your…", "Supercharge your…", "Bridge the gap", "In conclusion", "Overall," as a paragraph starter, "Firstly… Secondly…", "I hope this helps", "Certainly," / "Absolutely," / "Great question!" as openers, and Moreover/Furthermore/Additionally/Interestingly/Notably as sentence starters.

### 8.3 Structural tells (humanizer patterns, strongest first)

1. **Not X but Y** staging, including split across sentences and clipped negative tails. State the point. Keep a contrast only when the reader genuinely holds the wrong belief and the copy corrects it with a fact.
2. **One-line closers** that restate ("That is the real win."). Cut them. A short paragraph survives only when it adds a fact.
3. **Deep-sounding sayings** ("the real question is", "what really matters", "X is the Y of Z"). Replace with the specific claim.
4. **Staged run-ups** ("Let's break this down", "Here's what you need to know"). Start with the thing itself.
5. **Arguing with no one** ("This isn't about…, don't get me wrong"). Delete the defence, keep the claim.
6. **Forced triads.** Lists of three by habit. If the tool has four outputs, name four. If it has two modes, name two.
7. **Dashes as glue.** Maximum one em dash per 500 words across the site copy, and the default is zero: use a comma, a colon, or a full stop and choose how the clauses relate.
8. **Inflated significance** ("marks a pivotal moment", "stands as a testament"). Ordinary facts stay ordinary. Pages end on the last concrete fact, not a send-off paragraph about the future.
9. **Borrowed authority.** "Experts say" is banned unless the expert is named, with the source linked. On this site the sources are standards and primary documents (WHO, MDN, NIST, a central bank's formula page), not "experts".
10. **Sales language.** No nestled, breathtaking, must-visit, rich (figurative), featuring, diverse array. State what the tool is and what it does.
11. **Bold as decoration and emoji bullets.** Bold marks a label a reader scans for (a result name, a step's verb) or it does not appear. Emoji never start list items; icons are the §9 icon set or the mascot.
12. **Chat residue.** "I hope this helps", "Let me know if…", "Want me to…?" never appear in page copy.

### 8.4 What good looks like instead

- **Specific numbers over adjectives.** "Counts up to roughly 500,000 words before it slows down" beats "handles large documents". Every performance or limit claim on a page is a number the builder actually tested, or it is cut.
- **Worked examples with real inputs** (§5 block 6) instead of descriptions of examples.
- **Friction admitted.** The PDF page says browser compression is modest. The due-date page says the rule assumes a 28-day cycle and gives the adjustment. A page that admits a limit gets believed about everything else.
- **Formulas shown, symbols defined, sources linked** (§5 block 7).
- **Active voice, named actor.** "The counter updates as you type", not "counts are updated in real time".

### 8.5 FAQ writing

Exactly 5 per tool page. Sources, in order: Google's People Also Ask for the primary keyword, the tool's own support-style questions (does it save my file? is it free? what is the limit?), and one limits question. Answers: 50–100 words, first sentence answers completely, no answer refers to "above" or "below" (answers get lifted out of context by snippets and AI engines), no question is a disguised sales pitch ("Why is QuickTools the best…?" is banned).

### 8.6 Titles and headings in copy

Headings name things ("EMI formula", "How to use the loan calculator"), they do not tease ("The number that changes everything"). Sentence case for H2/H3. Buttons are a verb plus an object ("Copy result", "Download PDF", "Spin the wheel") — never "Submit", never "Click here", never "Go".

### 8.7 YMYL rules (money and health pages — registry `ymyl: true`)

- A visible one-line disclaimer under the tool: educational estimate, not financial or medical advice, with the specific gap named ("This estimate does not include lender fees or insurance").
- Formulas and bands cite the primary source on the page: WHO for BMI bands, Mifflin-St Jeor (with the journal reference) for calorie maths, Naegele's rule for due dates, the standard amortisation formula for loans. No health claim without a source a reader can open.
- No diagnosis, prediction or reassurance language. The ovulation result is a window with its uncertainty printed in the result, not a promise. The BMI result is a band and what the band means generally, not a judgement about the visitor.
- "Last updated" dates on YMYL pages are reviewed every 6 months even if nothing changed, and the review is logged in the registry `updated` field only when the page was actually re-checked.

### 8.8 The pre-publish writing check (runs on every page, §13)

Banned-word scan (automated, list in §8.2) → em-dash count → three-same-length-sentences scan by eye → read the page aloud once → portability test: if a paragraph could be pasted onto a competitor's tool page without changing a word, it is generic and gets rewritten with this tool's real numbers → every claim traced to a test, a formula or a linked source, or cut.

---

## 9. Design system — soft neo-brutalism with a mascot

Direction (design-taste skill, adapted to the owner's brief): QuickTools is a software site (`data-type="software"`), so a playful system is legitimate here, but the skill's anti-slop rules still bind: one system, one button pair, one card style, one radius scale, no gradients, no violet/lavender anywhere, no scroll-fade animations, no tilt, hover states that answer the pointer (cards lift 2 px, buttons step down on press), and a finish gate in a real browser (§13). Soft neo-brutalism gives the site a face competitors do not have: thick ink borders and hard offset shadows, in pastel grounds soft enough for a calculator you stare at for a minute.

### 9.1 Tokens (the whole palette; nothing outside this table ships)

```css
:root{
  --paper:#FFF6E9;        /* page ground, warm cream */
  --surface:#FFFFFF;      /* cards, tool panels */
  --ink:#171412;          /* text, borders */
  --muted:#5C554D;        /* secondary text, on paper only */
  --yellow:#FFC93C;       /* primary action, mascot body accent */
  --coral:#FF6B4A;        /* secondary accent, alerts */
  --mint:#7BD3A8;         /* success, health category */
  --sky:#6EC1E4;          /* converters category */
  --pink:#FFB3C7;         /* generators category */
  --peach:#FFD9A0;        /* money category */
  --lilac-note: none;     /* violet/lavender are banned on this site */
  --border:2.5px solid var(--ink);
  --shadow:5px 5px 0 var(--ink);
  --shadow-sm:3px 3px 0 var(--ink);
  --radius:16px;          /* the one radius; panels 16, buttons 12, chips 999 */
  --font-display:"Bricolage Grotesque", sans-serif;
  --font-body:"Inter", system-ui, sans-serif;
  --font-mono:"JetBrains Mono", ui-monospace, monospace;
}
```

Category colours are used for the hub band, the card's top strip and the breadcrumb chip — one colour per category, everywhere, so a returning visitor learns the map. They never colour body text.

### 9.2 Components (build once, reuse 63 times)

- **Buttons:** primary = yellow fill, ink border, hard shadow; on hover it translates 1 px toward the shadow, on press it sits on the shadow (shadow collapses to 1 px). Secondary = white fill, same border/shadow. One pair, sitewide. Full width on mobile.
- **Tool panel:** white surface, border, radius 16, shadow; the input area is a recessed well (paper ground, inset border) so the working area reads as the working area. Results appear in a mono-font result band with a mint left strip when a result is valid, coral when an input is rejected (with the reason written out, §12).
- **Cards (tools, related):** white, border, shadow-sm, category strip on top, tool name in display font, one line of plain description, mascot mini-spot on Wave 1 cards only (consistency beats cuteness: either every card in a grid has a spot or none does).
- **Chips:** category and "Free / No sign-up / Works offline" facts as chips under the H1 where true. Max three chips. Chips state facts, never adjectives ("Fast" is banned as a chip; "Works offline" is a fact).
- **Header:** paper ground, ink bottom border, wordmark with Pip's head as the Q's counter replacement is banned (logo tricks hurt legibility); Pip sits beside the wordmark. Nav = the 6 hubs + Search. Sticky, with a hard bottom border, no blur, no translucency.
- **Dark mode:** not in Waves 1–3. The cream system is the identity; a half-built dark theme is worse than none. (The notepad tool itself may offer an editor dark toggle inside the tool, because people write at night; that is a tool feature, not a site theme.)

### 9.3 Typography

Display: Bricolage Grotesque for H1/H2 and numbers in result bands (it has the chunky, friendly cut neo-brutalism needs). Body: Inter at 17 px / 1.6 on desktop, 16 px mobile. Mono: JetBrains Mono for code tools, hashes, UUIDs and result values the user will copy. Headings sentence case. Type scale: 40/32/24/20/17 — five sizes, no others.

### 9.4 Mascot — Pip

- **Who:** Pip, a round-bodied wrench with short legs, one raised arm, and a notch head. Yellow body (`--yellow`), ink outline at the same 2.5 px weight as every border, white glove hands. Pip is a tool that helps, which is the whole brand in one drawing.
- **Asset sheet (built once, before Wave 1 pages):** front pose (header/footer), waving (homepage hero), working pose holding a pencil (worked-example blocks), thinking pose (FAQ blocks, used sparingly), celebrating (result success state inside two or three tools only), sleeping (404 page), magnifier pose (search/empty states). 7 poses total, SVG masters, exported at the sizes used. No new pose gets drawn for a single page; a page that needs an eighth pose files it as a design task and waits.
- **Rules:** Pip never appears inside the working area of a tool (he is furniture, not interface). Never more than twice on one page (hero/example + footer counts as the standard two). Pip never holds, points at, or endorses a product, an ad, or a claim. Alt text for Pip images is `alt=""` (decorative) except the About page, where he is the subject and gets a real description. No captions under Pip images (design-taste house rule: no caption under any image; credits live in one footer line).
- **Favicon:** Pip's head, simplified to read at 16 px (notch + two eyes), tested at actual size before Wave 1 ships.

### 9.5 Motion

Hover/press states from §9.2, the wheel spin and timer animations inside their tools, and nothing else. No entrance animations on content sections, no parallax, no scroll-linked movement. `prefers-reduced-motion` disables the wheel's spin blur and any non-essential animation; tools remain fully usable.

### 9.6 Images and OG artwork

- **OG image per tool (1200×630):** generated from one template: paper ground, tool name in display font, one-line job, Pip in the working pose, category colour band. Generated at build from the registry so a title change regenerates the image. PNG, under 200 KB.
- **In-page images:** the example-block spot (Pip pose or a real screenshot of the tool with real data in it — a screenshot with empty fields is a placeholder and fails the gate). Screenshots are taken from the built tool, at 1440 and 390, and are the same images the §13 check produces, so what is pictured is what ships.
- **Format/weight:** SVG for mascot and icons; WebP for screenshots, PNG only for the signature/barcode-class exports the tools produce for users. Every raster in-page image under 100 KB, width/height attributes set (CLS).
- **Icons:** one open-source icon set (Lucide, ISC licensed), drawn in ink at 2.5 px stroke to match the border weight, used at 20–24 px. No emoji as icons anywhere in UI. File-type icons (PDF, JPG) use the real file-extension labels in the icon, not fake brand logos.

---

## 10. Site furniture — homepage, hubs, author, footer, legal

### 10.1 Homepage

Hero screen: H1 "Free online tools that finish the job" is a draft line, not approved copy — the approved H1 follows §8 and names the category and the user plainly (working draft: "QuickTools — 63 free online tools, no sign-up"). One hard fact on the first screen: "Every tool runs in your browser. Nothing you type or upload leaves this tab." Pip waving, a working search box (the homepage's main action), and the 12 most-used tool cards below the fold line of the first screen, then the 6 hub bands, then a short "How QuickTools works" block (3 short paragraphs: local-first, free, who makes it), then FAQ (5, about the site), then footer. The homepage does not try to be a landing page for a product that needs selling; it is a toolbox lid. Search is client-side over the registry (name + keywords field), results as cards, keyboard navigable.

### 10.2 About and author

About page carries: what the site is (two short paragraphs), the local-first promise and how to verify it (open dev tools, watch the network tab — a claim a reader can test beats a badge), the author block, a "How tools are checked" paragraph (each tool's logic has tests; formulas cite sources; §13 in plain words), and a corrections contact. Author block: real photo (not initials, not the mascot), name, role, one sentence of relevant background that is true, LinkedIn or GitHub link. The same block, shortened to one line plus photo, closes every tool page (§5 block 12).

### 10.3 Footer (every page, identical)

Four columns: **Tools** (top 8 by wave, then "All tools" → sitemap-style index page `/all-tools/` listing all 63 grouped by hub), **Categories** (the 6 hubs), **QuickTools** (About, Contact, Privacy, Terms), **Good to know** (llms.txt link labelled "For AI assistants (llms.txt)", GitHub repo link, "All tools run in your browser" line). Bottom line: © year QuickTools, "Made by [Author]", one-line image/icon credit (Lucide icons, ISC; fonts under their OFL licences), and the privacy sentence: "No accounts. No uploads. Analytics counts tool uses, never your text or files." Footer copy follows §8 like everything else.

### 10.4 Legal and trust pages

Privacy (plain language, lists exactly what analytics records per §11, states files/text are never transmitted, localStorage use named per tool), Terms (tools provided as-is, estimates are educational, user is responsible for checking results that matter — written plainly, not pasted from a generator without reading), Contact (a real monitored email or form; a form on Pages posts to a third-party form endpoint named in Privacy, since Pages has no backend). Disclaimer content for YMYL tools lives on the tool pages themselves (§8.7); the Terms page does not bury it.

---

## 11. Analytics and Search Console

- Google Search Console + Bing Webmaster Tools verified at launch, sitemap submitted to both.
- Analytics: one privacy-respecting counter (Plausible or GA4 — decide at launch; if GA4, IP anonymisation on and no advertising features). Events per §2.5. The dashboard question is "which tools get used and finished", not "who visited".
- Monthly routine (30 minutes, logged in `seo/`): GSC queries per tool vs its primary keyword (cannibalisation check), pages stuck at positions 8–20 (title/meta refresh candidates per seo-skills `seo-title-optimization`: check the live SERP, rewrite for the gap, log the change and date), zero-impression tools after 60 days (hub linking and intent check before any rewrite), AI visibility log (§6.7), broken-link and 404 report review.
- No rank-tracking promises and no traffic forecasts are written anywhere public. Internal targets are §1's.

---

## 12. Tool implementation rules (correctness is the SEO)

A tool that returns a wrong number is a page that earns a "this site is wrong" reputation no copy can fix. Rules:

1. **Money maths in decimal-safe code.** No raw float arithmetic for currency results; use integer minor units or a decimal helper. Round half-up at display, state the rounding. Loan/mortgage results cross-checked against two independent published calculators at build time, fixtures stored as tests (principal, rate, term, expected payment to the cent).
2. **Dates use a real date library** (`date-fns` or Temporal where available) — hand-rolled month maths is how age calculators end up wrong in February. Time-zone tool uses `Intl` with the IANA database, never a hand-kept offset table (offsets change; DST is the test suite: include a spring-forward and a fall-back case).
3. **Randomness that matters is crypto-grade.** Password generator and any "fair draw" claim use `crypto.getRandomValues` with rejection sampling (no modulo bias). `Math.random` in a password or picker tool is a P0 defect.
4. **File tools validate before they process:** type by content where feasible, size limits stated on the page and enforced in code (PDF tools 25 MB, GIF maker 50 MB with a pre-warning), corrupt file → a written reason and what to try, never a spinner forever or a blank result.
5. **Every error is a sentence a person can act on**, in the coral result band: what was rejected, why, what to change. "Invalid input" alone is a defect.
6. **Copy/download always work:** every result that a user would want out of the page has Copy and, where a file makes sense, Download. Copied text is exactly the displayed text (mono result band is the source of truth).
7. **State survives accidents:** text tools keep input in memory on accidental navigation prompts where the platform allows; the notepad persists to localStorage by design and says so.
8. **Accessibility is implementation, not polish:** every input has a visible label, results are in an `aria-live="polite"` region for tools whose results update as you type, focus is visible with the ink outline offset (never removed), all actions reachable and operable by keyboard, contrast of muted text on paper passes WCAG AA (checked in gate), tap targets ≥ 44 px.
9. **The three non-local exceptions, named:** YouTube Thumbnail Downloader builds image URLs on YouTube's CDN (the visitor's browser fetches from YouTube — the page states this in one line); currency conversion is **not in the 63** for exactly this reason (it needs a rates API) and stays out until a cached-rates design is approved; any future tool needing a server gets its own decision before it joins the registry.

---

## 13. Quality gates — nothing ships on a vibe

Adapted from claude-blog's five delivery gates and the design-taste finish gate. A tool page ships only when all five pass; the PR records the results.

| Gate | Check | Pass condition |
|---|---|---|
| 1. Logic | Unit tests for `tool.ts` incl. edge fixtures (leap dates, DST, rounding, empty/huge inputs) | All green; fixtures include at least one case that broke a competitor's tool or a past build |
| 2. Copy | §8.8 check: banned-word scan, dash count, portability test, claim tracing, FAQ rules | Zero banned hits; every claim traced |
| 3. SEO/schema | Title/meta unique + within §6 limits; one H1; canonical correct; JSON-LD validates and matches visible content; answer block 40–60 words; zero orphan (link-graph walk) | All pass in the automated page-gate script on the built page |
| 4. Design | Screenshots at 1440, 1024, 768, 390 (+320 overflow walk): tool above the fold, one system (buttons/cards/radius), Pip count ≤ 2, no caption under images, tap targets, contrast | Reviewed by eye against §9; failures fixed, not waived silently — a waiver is written in the PR with its reason |
| 5. Performance | §2.3 budgets measured on the built page (Lighthouse CI or equivalent, mobile profile) | No budget row in FAIL |

Reviewer rule (from claude-blog): whoever or whatever reviews a page can block it. A page scoring under the bar on any gate returns with specific fixes, not general feedback. The gate script's output is pasted into the PR; "looked fine locally" is not a result.

---

## 14. Build order and waves

| Wave | Tools | Why this order |
|---|---|---|
| **0 — Foundation (before any tool)** | Repo, Astro scaffold, Base + ToolPage layouts, design tokens, header/footer, Pip asset sheet (7 poses + favicon), registry with all 63 rows, page-gate script, homepage skeleton, About/Privacy/Terms/Contact, robots/sitemap/llms.txt generation | Every later tool is then a content + logic task inside a finished frame. Building tools before the frame is how 63 pages end up with 63 headers |
| **1 — Prove it (12 tools)** | Online Notepad, Word Counter, Character Counter, Case Converter, Percentage Calculator, Loan Calculator, Tip Calculator, Discount Calculator, BMI Calculator, Age Calculator, Online Timer, Unit Converter, JSON Formatter, Password Generator, Random Number Generator, QR Code Generator | Highest everyday demand across five different hubs (so every hub launches alive), mostly S/M difficulty, includes the flagship notepad and the developer backlink asset (JSON). *Count note: this list is 16; trim to Notepad, Word, Character, Case, Percentage, Loan, BMI, Age, Timer, Unit, JSON, QR if the wave must be smaller — the other four open Wave 2* |
| **2 — Fill the hubs (18)** | Find & Replace, Lorem Ipsum, Sentence Counter, Color Picker, Favicon, YouTube Thumbnail, Mortgage, Compound Interest, Salary/Hourly, Tax, Calorie, Date Difference, Days Until, Time Zone, Pomodoro, Celsius/Fahrenheit, Kg to Lbs, Miles to Km, Base64, URL Encoder, UUID, Dice Roller/Coin Flip, Fancy Text, Wheel of Names | Every hub reaches critical mass; SERP tables (converters) and modes (tax) land here |
| **3 — Files and the careful pages (13)** | Compress PDF, JPG to PDF, PDF to JPG, Rotate PDF, Savings Goal, Break-Even, Due Date, Ovulation, Number to Words, Roman Numeral, Binary, Cooking, Time Duration, Hash, Signature, Barcode | Heavy libraries and YMYL care go after the keyword verification in §6.8 and after the frame has proven itself. *Trim/expand by the §6.8 data* |
| **4 — Fun and creators (rest)** | GIF Maker, Username Generator, Whiteboard, Typing Speed Test, Business Name Generator, Hashtag Generator, Email Signature Generator | Lower everyday urgency, higher novelty; they earn shares and return visits once the base ranks |

Cadence rule (owner's standing rule from his other sites, applied here): drafts and pages are shown for approval in batches; nothing auto-publishes. A wave is "done" when its pages pass §13 and are live, not when drafts exist.

---

## 15. Per-tool title & meta table (all 63)

CTR copy per §6.2/§6.3. Titles marked † run long on narrow screens; the registry stores a shorter `shortTitle` for cards/OG where noted in build. Metas are drafts to be tightened at build against the live SERP for that keyword (seo-title-optimization workflow), not pasted blind.

| Slug | Title | Meta description |
|---|---|---|
| online-notepad | Online Notepad — Write & Save Notes Free, No Sign-Up | Write notes in your browser with auto-save, dark mode and export to .txt. No sign-up, no download, and your notes never leave your device. |
| word-counter | Word Counter — Count Words, Characters & Sentences | Count words, characters, sentences and reading time as you type. Paste any text and get the count instantly. Free, no sign-up, nothing uploaded. |
| character-counter | Character Counter — Count Letters With & Without Spaces | Count characters with and without spaces, plus word and line counts. Built for essays, posts and meta tags. Free and instant, in your browser. |
| case-converter | Case Converter — UPPER, lower, Title & Sentence Case | Convert text between uppercase, lowercase, Title Case, sentence case and more, then copy it in one click. Free, no sign-up, works as you type. |
| find-and-replace | Find & Replace Online — Replace Text in Seconds | Find and replace words or phrases in any text, with match case and whole-word options. See the replacement count before you copy. Free, in-browser. |
| lorem-ipsum-generator | Lorem Ipsum Generator — Paragraphs, Sentences & Words | Generate lorem ipsum placeholder text by paragraph, sentence or word count, and copy or download it instantly. Free, no sign-up. |
| sentence-counter | Sentence Counter — Count Sentences & Paragraphs Online | Count sentences, paragraphs, words and characters in any text. Useful for essays, speeches and readability checks. Free and instant. |
| compress-pdf | Compress PDF Online — Reduce PDF Size Free, No Upload | Shrink a PDF in your browser without uploading it to a server. Your file stays on your device from start to finish. Free, no sign-up. |
| jpg-to-pdf | JPG to PDF — Convert Images to a PDF Free, No Upload | Turn JPG and PNG images into one PDF, with page size, orientation and margin controls. Files never leave your device. Free, no sign-up. |
| pdf-to-jpg | PDF to JPG — Convert PDF Pages to Images Free | Convert each page of a PDF into a JPG image at the quality you pick, then download pages one by one or as a zip. No upload, no sign-up. |
| rotate-pdf | Rotate PDF — Turn Pages 90°, 180° or 270° Free | Rotate single pages or a whole PDF and save the fixed file. Preview every page before you save. Your PDF never leaves your device. |
| color-picker-from-image | Color Picker From Image — Get HEX, RGB & HSL Codes | Upload an image and click any point to get its HEX, RGB and HSL colour codes, plus the image's main palette. The image stays in your browser. |
| favicon-generator | Favicon Generator — Make Every Icon Size From One Image | Turn an image or letter into a full favicon set: ICO, PNG sizes and Apple touch icon, plus the HTML to install them. Free, no sign-up. |
| youtube-thumbnail-downloader | YouTube Thumbnail Downloader — Full HD, HD & SD | Paste a YouTube link and download its thumbnail in full HD, HD or SD, whichever sizes the video actually has. Free, no sign-up. |
| gif-maker | GIF Maker — Turn a Video Clip Into a GIF Free | Trim a short video clip, set the width and frame rate, and export a GIF. Processing happens in your browser; large files get a warning first. |
| percentage-calculator | Percentage Calculator — X% of Y, % Change & More | Work out percentages three ways: X% of a number, one number as a % of another, and percentage increase or decrease. Free and instant. |
| loan-calculator | Loan Calculator — Monthly EMI, Interest & Schedule | Calculate your monthly loan payment (EMI), total interest and full repayment schedule for any loan amount, rate and term. Free, no sign-up. |
| mortgage-calculator | Mortgage Calculator — Monthly Payment & Breakdown | Estimate your monthly mortgage payment with principal, interest and optional tax and insurance, broken down month by month. Free. |
| compound-interest-calculator | Compound Interest Calculator — Growth Over Time | See how savings or investments grow with compound interest, regular deposits and a year-by-year table. Free, no sign-up. |
| salary-to-hourly-calculator | Salary to Hourly Calculator — Convert Pay Both Ways | Convert an annual, monthly or weekly salary into an hourly rate, or turn an hourly wage into a salary. Hours and weeks are editable. |
| tip-calculator | Tip Calculator — Work Out the Tip & Split the Bill | Enter the bill, pick a tip percentage and split it between any number of people. See each person's share in one tap. Free and instant. |
| discount-calculator | Discount Calculator — Sale Price After % Off | Work out the price after a percentage discount, stacked discounts and tax. See exactly what you save. Free, no sign-up. |
| tax-calculator | Tax Calculator — Add or Remove GST, VAT & Sales Tax | Add tax to a net price or strip it out of a gross price for GST, VAT or sales tax, at any rate you set. Country presets included. Free. |
| savings-goal-calculator | Savings Goal Calculator — Monthly Deposit to Reach a Goal | Find the monthly deposit that reaches your savings goal by your target date, with interest included, or see when a deposit reaches a goal. |
| break-even-calculator | Break-Even Calculator — Units & Revenue to Cover Costs | Enter fixed costs, price and variable cost per unit to find how many units you must sell to break even, in units and in revenue. Free. |
| bmi-calculator | BMI Calculator — Check Your BMI in Metric or Imperial | Calculate your body mass index from height and weight and see the WHO band it falls in. Metric and imperial. An estimate, not a diagnosis. |
| calorie-calculator | Calorie Calculator — Daily Calories & TDEE by Activity | Estimate your daily calorie needs with the Mifflin-St Jeor equation and your activity level, with maintenance, cut and bulk ranges. Free. |
| due-date-calculator | Due Date Calculator — Pregnancy Due Date From LMP | Estimate a pregnancy due date from the first day of the last period, with cycle-length adjustment and key milestone dates. Free. |
| ovulation-calculator | Ovulation Calculator — Fertile Window & Next Period | Estimate ovulation day and the fertile window from your last period and cycle length, shown as a range because cycles vary. Free. |
| age-calculator | Age Calculator — Exact Age in Years, Months & Days | Work out an exact age from a date of birth: years, months, days, total days lived and the countdown to the next birthday. Free and instant. |
| date-difference-calculator | Date Difference Calculator — Days Between Two Dates | Count the days, weeks and months between two dates, with an option to include the end date. Useful for deadlines, ages and contracts. |
| days-until-calculator | Days Until Calculator — Countdown to Any Date | Count the days, weeks and hours until a date you pick, with presets for Christmas, New Year and other big days. Free, no sign-up. |
| time-zone-converter | Time Zone Converter — Convert Times Between Cities | Convert a time between cities and time zones with daylight saving handled correctly, and see the difference in hours at a glance. Free. |
| online-timer | Online Timer & Stopwatch — Countdown With Alarm, Laps | Set a countdown timer with an alarm, or switch to the stopwatch with laps. Works full-screen, no download, no sign-up. Free. |
| pomodoro-timer | Pomodoro Timer — 25-Minute Focus Sessions Online | Run 25-minute focus sessions with 5-minute breaks, custom lengths and a session tracker. Sound is off until you turn it on. Free. |
| unit-converter | Unit Converter — Length, Weight, Temperature & More | Convert length, weight, temperature, volume, area, speed and data units in one place, both directions as you type. Free, no sign-up. |
| celsius-to-fahrenheit | Celsius to Fahrenheit Converter — With Chart | Convert °C to °F and back instantly, with a table of common temperatures for weather, cooking and body temperature. Free. |
| kg-to-lbs | Kg to Lbs Converter — Kilograms to Pounds, With Table | Convert kilograms to pounds and back, with a 40–120 kg table for gym and health use. Stone and pounds shown too. Free and instant. |
| miles-to-km | Miles to Km Converter — With Race Distance Table | Convert miles to kilometres and back, with 5K, 10K, half-marathon and marathon distances worked out for you. Free, no sign-up. |
| number-to-words | Number to Words Converter — Numbers & Money in Words | Turn numbers into words for cheques, invoices and forms, with a currency mode that writes amounts in dollars or rupees. Free. |
| roman-numeral-converter | Roman Numeral Converter — Numbers to Roman & Back | Convert numbers 1–3999 into Roman numerals, or turn Roman numerals back into numbers, with year examples. Free and instant. |
| binary-converter | Binary to Text Converter — Binary, Hex & Text | Convert text into binary or hex, and binary or hex back into readable text, in one tool. Copy any result in one click. Free. |
| cooking-converter | Cooking Converter — Cups to Grams by Ingredient | Convert cups to grams and back using the right weight for each ingredient, because a cup of flour and a cup of sugar differ. Free. |
| time-duration-converter | Time Duration Converter — Minutes, Hours, Days & Seconds | Convert between seconds, minutes, hours and days, or add and subtract two durations. Built for payroll, editing and lab work. Free. |
| json-formatter | JSON Formatter & Validator — Format, Minify, Find Errors | Paste JSON to format or minify it, with invalid lines flagged and the error named. Runs in your browser; your data goes nowhere. Free. |
| base64-encoder-decoder | Base64 Encoder & Decoder — Text and Files Online | Encode text or a file to Base64, or decode Base64 back, with a URL-safe option. Everything happens in your browser tab. Free. |
| url-encoder-decoder | URL Encoder & Decoder — Percent-Encoding Made Plain | Encode or decode URLs and query strings, with a plain note on the difference between full-URL and component encoding. Free, instant. |
| password-generator | Password Generator — Strong Random Passwords, Nothing Stored | Generate strong random passwords with the length and symbols you pick, using browser cryptography. Nothing is stored or sent. Free. |
| uuid-generator | UUID Generator — Bulk v4 UUIDs, Copy in One Click | Generate one UUID or a bulk list of version 4 UUIDs and copy them all at once. Formed in your browser, never stored. Free. |
| hash-generator | Hash Generator — SHA-256, SHA-512, SHA-1 & MD5 | Hash text or a file with SHA-256, SHA-512, SHA-1 or MD5 and compare hashes. Runs locally in your browser; files are never uploaded. |
| random-number-generator | Random Number Generator — Pick Numbers in Any Range | Generate random numbers in any range, with a no-duplicates option and as many results as you need, using crypto-grade randomness. Free. |
| dice-roller | Dice Roller & Coin Flip — d4 to d100, Roll Online | Roll any dice from d4 to d100, roll several at once with totals, or flip a coin. Fair random results from browser cryptography. Free. |
| username-generator | Username Generator — Gaming, Cool & Professional Names | Generate username ideas by style: gaming, cool, aesthetic or professional, then save the ones you like. Availability is not checked. Free. |
| online-whiteboard | Online Whiteboard — Draw, Sketch & Export as PNG | Draw on a blank board with pen, shapes and colours, then export your sketch as a PNG. No sign-up, and the board lives in your tab. Free. |
| typing-speed-test | Typing Speed Test — WPM & Accuracy in 60 Seconds | Take a 30, 60 or 120-second typing test and get your words per minute, accuracy and the characters you missed. Free, no sign-up. |
| qr-code-generator | QR Code Generator — URL, Text, WiFi & vCard, Free | Make a QR code for a link, text, WiFi network or contact card, pick a size and download it as PNG or SVG. No sign-up, no expiry. Free. |
| business-name-generator | Business Name Generator — Ideas From Your Keyword | Enter a keyword and your trade to get business name ideas you can shortlist. Trademark and domain checks stay yours to run. Free. |
| fancy-text-generator | Fancy Text Generator — Fonts for Instagram & TikTok | Turn plain text into fancy Unicode fonts for bios and posts, and tap any style to copy it. Works on Instagram, TikTok and Discord. Free. |
| hashtag-generator | Hashtag Generator — Copy-Ready Sets by Keyword | Enter a topic and get grouped hashtag sets you can copy in one tap for Instagram, TikTok and X. No promises about reach, just the tags. |
| signature-generator | Signature Generator — Draw or Type, Download PNG | Draw your signature with a mouse or finger, or type it in a script font, and download a transparent PNG for documents. Free, no sign-up. |
| barcode-generator | Barcode Generator — CODE128, EAN-13 & UPC, Print-Ready | Generate CODE128, EAN-13 or UPC barcodes with check-digit validation, and download a print-ready image. Invalid codes are rejected with a reason. |
| email-signature-generator | Email Signature Generator — Copy Into Gmail & Outlook | Build an email signature with a live preview and copy it as rich HTML into Gmail or Outlook, with install steps for both. Free. |
| wheel-of-names | Wheel of Names — Spin to Pick a Random Winner | Paste a list of names, spin the wheel and pick a random winner. Remove winners between spins for raffles and classroom picks. Free. |

---

## 16. Open decisions for the owner (answer these and the doc is final)

1. **Author name and photo for §10.2** — default in this doc is Harsha Zoysa, matching your other sites. Confirm, or name someone else.
2. **Mascot name** — "Pip" is a proposal. Rename now, not after the asset sheet is drawn.
3. **Analytics choice** — Plausible (paid, simple, no cookie banner) vs GA4 (free, heavier, consent work). Doc defaults to Plausible's model of counting uses, not people.
4. **Wave 1 size** — 16 tools as listed, or the trimmed 12 (§14).
5. **Custom domain later** — noted in §0.7 as a future move if monetisation grows. No action now.

*End of documentation. Companion file: `tools-registry.csv` (the §3 + §15 data in spreadsheet form, ready to become `src/data/tools.json`).*
