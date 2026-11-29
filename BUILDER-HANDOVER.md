# QuickTools — AI Builder Handover

## Files you are receiving

1. `quicktools-full-documentation.md` — the master document (78 KB, §0–§16). Reference copy only. Do NOT rely on reading this file alone in one load: builders have silently truncated large files before on this owner's projects (a previous 68 KB spec was cut at 25,245 bytes and the builder reported whole sections missing).
2. Six part files — the same document split into builder-sized pieces, each under 22 KB. **These are what you read and build from:**
   - `quicktools-part1-foundations-registry.md` — §0 Decisions, §1 What this is, §2 Technical architecture, §3 The 63-tool registry
   - `quicktools-part2-architecture-seo.md` — §4 Site architecture & linking, §5 Tool page anatomy, §6 SEO system
   - `quicktools-part3-schema-writing.md` — §7 Structured data & head meta, §8 Writing / no-slop rules
   - `quicktools-part4-design-site-furniture.md` — §9 Design system & mascot, §10 Homepage/footer/author/legal, §11 Analytics
   - `quicktools-part5-implementation-gates-waves.md` — §12 Tool implementation rules, §13 Quality gates, §14 Build waves
   - `quicktools-part6-titles-meta-decisions.md` — §15 Title & meta for all 63 tools, §16 Open decisions
3. `tools-registry.csv` — the registry in spreadsheet form. Convert it to `src/data/tools.json` exactly; do not rename slugs, tools or categories.

## First reply required from the builder (before writing any code)

Reply with all of the following, or stop and ask:

1. Confirm you read all six part files. List the section numbers you can see (§0–§16). If any part failed to load or looks cut off mid-section, say which one. Do not guess at missing content.
2. Play back, in your own words: the stack, the URL rule, the page anatomy order (§5), the one-keyword-per-page rule (§6.1), and the five quality gates (§13).
3. State the open decisions in §16 and which default you will use for each until the owner answers. Defaults: author = Harsha Zoysa (placeholder photo position only, no fake photo), mascot name = Pip, Wave 1 = the trimmed 12 tools.
4. Propose the Wave 0 file tree only. No tool code yet.

## Build order (do not skip ahead)

- **Wave 0 first** (§14): scaffold, layouts, design tokens, header/footer, Pip asset sheet, registry, page-gate script, homepage skeleton, legal pages, robots/sitemap/llms.txt generation. Show screenshots at 1440 and 390 before continuing.
- **Then Wave 1 tools, one pull request per tool**, each passing all five gates in §13 with the gate output pasted into the PR.
- Stop after Wave 1 and report. Waves 2–4 start only on the owner's word. Nothing auto-publishes beyond what the owner approves.

## Hard rules that override builder defaults

- Astro static output. Content in the initial HTML. No SPA, no client-only rendering of page copy.
- Flat tool URLs: `quicktools.github.io/<slug>/` with trailing slash. Categories are hubs, not URL segments.
- Titles, meta descriptions, slugs and tool names come from Part 6 and the registry verbatim. Do not rewrite them for variety.
- Writing on every page follows §8: banned words list, no "Not just X, but Y", max one em dash per 500 words (default zero), no one-line closers, no invented statistics or credentials.
- Design follows §9 tokens exactly: cream ground, 2.5px ink borders, hard offset shadows, one radius, category colours. No gradients, no violet/lavender, no emoji as icons, no scroll animations.
- Every tool runs locally in the browser. No user text or files are sent anywhere, and analytics never records user input (§2.5, §12).
- If this document and a builder habit disagree, this document wins. If two parts of this document disagree, stop and ask the owner instead of picking one silently.
