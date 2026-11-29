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

