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

