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

