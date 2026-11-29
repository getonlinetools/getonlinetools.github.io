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

