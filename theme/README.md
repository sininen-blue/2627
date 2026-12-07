# CITEC-FSUU Slidev Theme (`./theme`)

Local [Slidev](https://sli.dev) theme modeled after the official **CITEC-FSUU** presentation template (*Father Saturnino Urios University — College of Information Technology, Entertainment, and Computing*).

## Usage

In a deck at the repository root (such as `slides.md`):

```yaml
---
theme: ./theme
---
```

In a deck inside `classes/<course>/`:

```yaml
---
theme: ../../theme
---
```

### Optional Cover Metadata (`themeConfig` or Slide 1 frontmatter)

Existing decks with a plain `# Lesson Title` on Slide 1 work automatically with zero config. To display the full course code and faculty block from Page 1 of the CITEC template, add `themeConfig` to your headmatter (or pass props directly on a `layout: cover` slide):

```yaml
---
theme: ../../theme
themeConfig:
  courseCode: CS 370
  faculty: Juan Dela Cruz
  facultyRole: CITEC FACULTY
  facultyPhoto: /faculty.jpg   # optional circular portrait
---

# Computer Organization and Architecture
```

## Available Layouts

| Layout | Matches PDF Page | Notes |
| --- | --- | --- |
| `cover` / `intro` | Page 1 | Purple header strip, FSUU & CITEC seals, course title, 13-pill accent bar, optional faculty block |
| `section` | Page 2 | Lesson divider with top navy/yellow/magenta geometry, right diagonal panel, bottom triangles & footer |
| `center` | Page 2 | Centered content / divider compatible with both short titles and multi-line callouts |
| `subsection` | Page 3 | Gold top title ribbon + dark rounded `subsection:` pill on the left + `::right::` content |
| `two-cols-header` | Page 3 / 4 | Gold top title ribbon (`#` or `##`) + `::left::` and `::right::` columns + CITEC footer |
| `two-cols` | Page 3 / 4 | Two balanced columns (`::right::`) with gold heading underlines + CITEC footer |
| `default` | Page 4 / 5 | Gold top title ribbon when slide begins with `#`/`##`; clean full-height branded canvas (Page 5) when omitted |
| `quote`, `fact`, `statement`, `image-left`, `image-right`, `end` | Branded | Styled to match CITEC-FSUU colors, seals, and typography |

## Color Schema

Supports **both** Light Mode (exact white/light CITEC template look) and Dark Mode (`--dark` CLI export compatible).
