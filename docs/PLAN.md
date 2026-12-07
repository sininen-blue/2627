# Plan: CITEC-FSUU Slidev Theme (`./theme`)

## Goal

Build a complete local Slidev theme in `./theme` faithfully replicating the
visual design of `references/Template [CITEC-FSUU].pdf` (College of Information
Technology, Entertainment, and Computing — Father Saturnino Urios University)
while remaining 100% backwards-compatible with all existing lecture decks in
`classes/**` (`comp102`, `cs370`, `gd373`) and `slides.md` so no existing
slides break, overflow, or lose readability when rendered or exported.

## Design Analysis (from `references/Template [CITEC-FSUU].pdf`)

- **Palette**
  - Purple bar / logo badge: `#7030A0`
  - Header CITEC magenta: `#A73593` (accent line `#BD5AA1`)
  - Gold / yellow header band & avatar ring: `#FFC000`
  - Bright yellow tech line / slashes: `#F3E831`
  - Deep navy / purple polygons: `#31296F`, `#401F71`, `#1E1335`
  - Slate-blue geometric accents: `#5A6C99`
  - Typography: `#1E1335` / `#051D64` / `#1C3751` headings, `#1B1F2A` body,
    `#CC66FF` / `#E5B3FF` footer label
- **Fonts**: `Montserrat` (headings / UI), `Poppins` (body), `Fira Code` (mono)
- **Assets**: Official FSUU seal (`fsuu-logo.png`) and CITEC seal
  (`citec-logo.png`) extracted with full alpha masks from the PDF.
- **5 PDF Template Archetypes → Slidev Layouts**
  1. **Page 1 — Course Cover (`cover`, `intro`)**: Top purple strip + right
     purple badge with CITEC & FSUU logos, institutional header text, main
     course code/title area, 13-pill decorative bar, optional circular faculty
     photo + faculty name/role on the right (configurable via headmatter
     `themeConfig` or per-slide frontmatter, graceful when omitted).
  2. **Page 2 — Lesson / Section Divider (`section`, `center` divider mode,
     `statement`, `fact`, `end`)**: Top-left navy/yellow/slate/magenta tech
     geometry, bottom-right dual triangles with yellow stripes, diagonal subtle
     accent backdrop on right, and standard CITEC-FSUU purple footer. Note:
     existing decks use `layout: center` both for 1–2 line section dividers and
     for longer centered callout slides (up to 6–8 lines), so `center.vue` must
     accommodate full-width centered content cleanly without overlapping right
     decorations.
  3. **Page 3 — Subsection + Content (`subsection`, `two-cols`,
     `two-cols-header`)**: Top gold `#FFC000` title banner (when slide starts
     with a heading, or styled seamlessly), dark `#1E1335` rounded pill option
     for subsection titles, two-column content area, and standard CITEC-FSUU
     corner-stripes + purple footer.
  4. **Page 4 — Standard Titled Content (`default`, `quote`)**: Top gold
     `#FFC000` title banner + clean spacious content area + CITEC-FSUU footer.
  5. **Page 5 — Blank Branded Canvas (`blank` / `default` without heading)**:
     Subtle paper/grain light canvas + CITEC-FSUU corner-stripes + purple
     footer, maximizing space for tall code/diagram slides.

## Backwards-Compatibility Safeguards

1. **Existing `classes/*/styles/index.css` overrides**: Every class folder sets
   `strong { color: var(--secondary); }` (`#D1AE4D`) and
   `em { color: var(--primary); }` (`#7A97EB`), originally tuned for a dark
   background. On the light CITEC theme, light yellow `#D1AE4D` and pastel blue
   `#7A97EB` would have low contrast on white unless handled carefully, OR dark
   mode (`export --dark` in `package.json`) might be triggered!
   - Check `package.json`: `"export": "slidev export --dark ..."`.
   - Supporting **both** light mode (authentic white/light CITEC PDF look) and
     dark mode (`html.dark`, tuned deep-navy/purple CITEC palette `#131022` so
     `slidev export --dark` AND `--primary`/`--secondary` in `classes/*/styles`
     look crisp and readable!) ensures neither `pnpm dev` nor `pnpm export`
     breaks! Even better: in light mode, ensure `strong` / `em` / `code` /
     `blockquote` have strong readable contrast while respecting class CSS.
2. **Vertical space & dense slides**: Existing decks have slides with 20–46
   lines (e.g., `magic-move` stacks, tables, `two-cols-header` + images).
   - Keep header band compact (~`3.1rem`) and footer bar compact (~`2rem`),
     keep decorations `pointer-events: none` behind content (`z-0` vs `z-10`),
     and size typography/margins carefully so 761 existing slides fit without
     clipping.
3. **Cover slide auto-compatibility**: Existing Slide 1 in every deck is plain
   `# Lesson Title` (with optional subtitle line) and no explicit `layout:`.
   Slidev automatically assigns `layout: cover` to Slide 1! `cover.vue` must
   look great with just `# Title` + optional subtitle AND support optional
   `courseCode`, `faculty`, `facultyRole`, `facultyPhoto` props/`themeConfig`.
4. **Clean up broken Seriph leftovers**: Remove hardcoded debug strings
   (`intro`, `section`, `fact`, `quiote`, `logo 1`, `Photo of faculty`) left in
   `./theme/layouts/*.vue`.

## Milestones

1. Extract crisp transparent PNG logos into `theme/assets/` and create reusable
   decorative/chrome Vue components (`CitecFooter.vue`, `CitecCoverHeader.vue`,
   `CitecSectionDecor.vue`).
2. Update `theme/package.json`, `theme/styles/layouts.css`, and
   `theme/styles/prism.css` with CITEC-FSUU typography, variables, light + dark
   palettes, and compact Gold Header Band styling.
3. Implement all layouts (`cover`, `intro`, `default`, `center`, `section`,
   `two-cols`, `two-cols-header`, `subsection`, `fact`, `quote`, `statement`,
   `image-left`, `image-right`, `end`).
4. Update `theme/example.md` & `theme/README.md` to showcase and document all
   CITEC-FSUU layouts and `themeConfig` options.
5. Render & visually inspect slides with Playwright/Slidev export across
   `theme/example.md`, `classes/comp102/06_variables.md`,
   `classes/cs370/01_introduction.md`, `classes/cs370/18_stacks.md`, and
   `slides.md` (in both light and `--dark` modes) to verify zero breakage.
