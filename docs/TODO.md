# TODO: CITEC-FSUU Slidev Theme (`./theme`)

## Tasks

- [x] Inspect `references/Template [CITEC-FSUU].pdf` pages, vector geometry,
      colors, fonts, and embedded logos
- [x] Audit existing Slidev decks in `classes/**` and `slides.md` for layouts,
      CSS overrides, dark-mode export flags, and dense slide edge cases
- [x] Extract and optimize FSUU & CITEC transparent logos into `theme/assets/`
- [x] Create reusable theme chrome components in `theme/components/`
      (`CitecFooter.vue`, `CitecCoverHeader.vue`, `CitecSectionDecor.vue`)
- [x] Update `theme/package.json` metadata, fonts (`Montserrat`, `Poppins`,
      `Fira Code`), and Slidev defaults
- [x] Rewrite `theme/styles/layouts.css` and `theme/styles/prism.css` with
      CITEC-FSUU color variables, gold top title bar, light + dark mode support,
      and backwards-compatible spacing for dense slides
- [x] Implement `cover.vue` and `intro.vue` matching PDF Page 1 (working cleanly
      for plain `# Title` Slide 1 as well as rich course/faculty metadata)
- [x] Implement `section.vue`, `center.vue`, `statement.vue`, `fact.vue`, and
      `end.vue` matching PDF Page 2 / divider aesthetics without clipping long
      `center` slides
- [x] Implement `default.vue`, `two-cols.vue`, `two-cols-header.vue`,
      `subsection.vue`, `quote.vue`, `image-left.vue`, and `image-right.vue`
      matching PDF Pages 3–5
- [x] Update `theme/example.md` and `theme/README.md` demonstrating all template
      layouts and `themeConfig` options
- [ ] Verify rendered slides (PNG/PDF export + visual inspection) on
      `theme/example.md` and existing decks (`comp102`, `cs370`, `slides.md`) in
      both light and dark modes
