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

