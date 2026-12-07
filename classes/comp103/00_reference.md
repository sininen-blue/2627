---
title: 01 Introduction — CITEC-FSUU Theme Reference
theme: ../../theme
exportFilename: exports/comp103/01_introduction
lineNumbers: true
themeConfig:
  courseCode: COMP 103
  faculty: NAME OF FACULTY
  facultyRole: CITEC FACULTY
---

# Intermediate Programming

Course Overview & Complete CITEC-FSUU Slidev Theme Reference

<!--
  SLIDE 1 — `cover` layout (default for Slide 1, matches Template PDF Page 1)
  Uses `themeConfig` in headmatter (or per-slide props: courseCode, faculty, facultyRole, facultyPhoto, background).
-->

---
layout: intro
courseCode: COMP 103 — REFERENCE DECK
faculty: CITEC DEPARTMENT
facultyRole: FATHER SATURNINO URIOS UNIVERSITY
---

# Theme Layout Catalog

Every available layout in `./theme` demonstrated in one presentation

<!--
  SLIDE 2 — `intro` layout
  Alias of `cover` that supports per-slide `courseCode`, `faculty`, `facultyRole`, `facultyPhoto`, and `background` overrides.
-->

---
layout: section
---

# Lesson 1

Introduction, Course Structure & Theme Layouts

<!--
  SLIDE 3 — `section` layout (matches Template PDF Page 2)
  Features the top navy/yellow/magenta geometry, right diagonal sky/lavender panel, bottom-right triangles, and compact footer.
-->

---
layout: subsection
subsection: COURSE OVERVIEW
---

# What We Will Cover (`subsection` — Basic)

::right::

- **Modular Programming** — Decomposing programs into reusable functions, modules, and packages
- **Core Data Structures** — Choosing wisely between `list`, `tuple`, `set`, and `dict`
- **Object-Oriented Design** — Modeling real-world entities with classes, encapsulation, and inheritance
- **Error Handling & I/O** — Writing defensive code with exceptions, file persistence, and unit tests

<!--
  SLIDE 4 — `subsection` layout (Usage A, matches Template PDF Page 3)
  Gold top banner (`#` or `##`) + dark rounded `subsection:` pill on the left + `::right::` content slot.
-->

---
layout: subsection
subsection: GRADING SYSTEM
---

# Assessment Breakdown (`subsection` — With Slots)

::left::

> Passing mark requires consistent laboratory submissions and practical code defense.

::right::

| Component | Weight | Deliverable |
| --- | --- | --- |
| **Class Standing** | `30%` | Quizzes, seatwork, code tracing |
| **Laboratory** | `30%` | Weekly programming exercises |
| **Major Exams** | `40%` | Prelim, Midterm, Semi-Final, Final |

::bottom::

*Note: Uses `::left::` (under the pill), `::right::`, and `::bottom::` slots inside `layout: subsection`.*

<!--
  SLIDE 5 — `subsection` layout (Usage B)
  Demonstrates optional `::left::` content below the dark subsection pill plus `::bottom::` full-width footnote.
-->

---
layout: default
---

## Standard Content Slide (`default` with Header)

Starting a `default` slide with `#` or `##` automatically renders the **CITEC full-bleed gold title ribbon** (PDF Page 4).

- **Typography Hierarchy** — Bold text uses high-contrast brand accents while *italics* highlight key terms
- **Inline Code** — Identifiers like `calculate_gwa()` or `student_records: dict[str, float]` stand out clearly
- **Mathematical Notation** — Supports inline LaTeX such as $O(n \log n)$ and $\sum_{i=1}^{n} c_i = O(n^2)$

> **Design Rule:** Keep each function focused on a single responsibility so it can be tested and reasoned about in isolation.

<!--
  SLIDE 6 — `default` layout with top H1/H2 heading (matches Template PDF Page 4)
-->

---
layout: default
---

```python {all|1-5|7-14|16-20}
# `default` layout WITHOUT a top heading (matches Template PDF Page 5)
# Omitting `#` or `##` at the top gives a full-height branded canvas for code or diagrams.
from dataclasses import dataclass

@dataclass
class Student:
    student_id: str
    name: str
    grades: list[float]

    def average(self) -> float:
        if not self.grades:
            return 0.0
        return round(sum(self.grades) / len(self.grades), 2)

if __name__ == "__main__":
    urian = Student("2026-0103", "Juan Dela Cruz", [92.0, 88.5, 95.0])
    print(f"{urian.name} ({urian.student_id}) -> Average: {urian.average()}")
```

<!--
  SLIDE 7 — `default` layout without top heading (matches Template PDF Page 5 full-canvas slide)
-->

---
layout: two-cols
---

## Monolithic Scripts (`two-cols`)

When each column starts with `#` or `##`, `layout: two-cols` renders **balanced gold heading underlines** inside each column:

- All logic lives in a single `.py` file
- Global variables mutate state unpredictably
- Copy-pasting code blocks to repeat behavior
- Hard to debug when inputs or requirements change

```python
# Fragile global state
total = 0
def add_score(x):
    global total
    total += x
```

::right::

## Modular Architecture

Clean separation of concerns across functions and modules:

- **Pure Functions** — Explicit parameters and return values
- **Type Hints** — Clear contracts for callers and IDEs
- **Reusability** — Importable across scripts and tests
- **Maintainability** — Isolate bugs to a single unit

```python
# Predictable pure function
def compute_average(scores: list[float]) -> float:
    return sum(scores) / len(scores) if scores else 0.0
```

<!--
  SLIDE 8 — `two-cols` layout
  Uses default left content + `::right::` slot with gold underlined column headers.
-->

---
layout: two-cols-header
---

## Comparing Data Structures (`two-cols-header`)

::left::

### Sequential & Set Types

1. **`list`** — Mutable ordered sequence `[10, 20, 30]`
2. **`tuple`** — Immutable fixed record `("COMP 103", 3)`
3. **`set`** — Unique unordered elements `{"CS", "IT", "EMC"}`

> Use a `set` when membership checks (`x in items`) matter more than element order.

::right::

### Complexity Reference

| Structure | Lookup | Append / Insert | Mutable? |
| --- | --- | --- | --- |
| `list` | $O(n)$ | $O(1)$ amortized | Yes |
| `tuple` | $O(n)$ | N/A | No |
| `set` | $O(1)$ avg | $O(1)$ avg | Yes |
| `dict` | $O(1)$ avg | $O(1)$ avg | Yes |

::bottom::

*`two-cols-header` combines the top CITEC gold banner with `::left::`, `::right::`, and optional `::bottom::` slots.*

<!--
  SLIDE 9 — `two-cols-header` layout (matches Template PDF Pages 3 & 4)
-->

---
layout: image-left
image: /modular-architecture.svg
backgroundSize: cover
---

## Layered Program Design (`image-left`)

`layout: image-left` pairs a full-bleed illustration on the left with a CITEC content slide on the right.

### Three-Layer Separation

1. **Presentation (`main.py`)**
   Handles user prompts, CLI arguments, and formatted output.
2. **Service Logic (`analytics.py`)**
   Performs calculations, validation, and sorting rules.
3. **Data Model (`models.py`)**
   Defines classes, dataclasses, and file serialization.

<!--
  SLIDE 10 — `image-left` layout
  Props: `image` (path or URL), `backgroundSize` ('cover' | 'contain'), `class`.
-->

---
layout: image-right
image: /data-structures.svg
backgroundSize: cover
---

## Choosing the Right Model (`image-right`)

`layout: image-right` places your explanation on the left and a visual diagram on the right.

- **Lists & Tuples**
  Keep ordered sequences of items where position has meaning.
- **Dictionaries**
  Map unique identifiers (such as `student_id`) directly to records in $O(1)$ average time.
- **Classes & Objects**
  Bundle related state and methods together once dictionaries become too nested.

<!--
  SLIDE 11 — `image-right` layout
  Props: `image` (path or URL), `backgroundSize` ('cover' | 'contain'), `class`.
-->

---
layout: quote
---

## Programming Wisdom (`quote`)

# "Programs must be written for people to read, and only incidentally for machines to execute."

Harold Abelson & Gerald Jay Sussman — *Structure and Interpretation of Computer Programs*

<!--
  SLIDE 12 — `quote` layout
  Renders inside a CITEC content slide with a gold-bordered callout box, large quote heading (`#`), and magenta/gold attribution paragraph.
-->

---
layout: fact
---

# 80%

Of software lifecycle cost is spent on maintenance, reading, and refactoring — not initial typing (`layout: fact`)

<!--
  SLIDE 13 — `fact` layout
  Uses the Section decorative frame with an oversized metric (`#`) and bold supporting caption.
-->

---
layout: statement
---

# First, solve the problem. Then, write the code.

`layout: statement` — High-impact single-sentence assertion for key principles

<!--
  SLIDE 14 — `statement` layout
  Uses the Section decorative frame for bold, centered declarations.
-->

---
layout: center
---

## Key Takeaway (`layout: center`)

Master **data structures** and **modular design**—when your data representation is clean, the algorithms become straightforward.

<!--
  SLIDE 15 — `center` layout
  Works for both short section callouts and multi-line centered summaries.
-->

---
layout: default
---

## Theme Layout Quick Reference

| Layout Name | Primary Use Case | Slots / Frontmatter Props |
| --- | --- | --- |
| `cover` / `intro` | Course title & metadata slide (PDF Page 1) | `courseCode`, `faculty`, `facultyRole`, `facultyPhoto`, `background` |
| `section` | Lesson / module divider (PDF Page 2) | Default slot (`# Lesson Title` + subtitle) |
| `subsection` | Topic overview with dark left pill (PDF Page 3) | `subsection:` prop + `# Title` + `::left::`, `::right::`, `::bottom::` |
| `default` | Standard content (Page 4) or full-canvas code (Page 5) | Starts with `#`/`##` for gold banner; omit for full-height canvas |
| `two-cols` | Side-by-side comparison without top banner | Default/`::left::` slot + `::right::` slot |
| `two-cols-header` | Gold banner + two columns (PDF Pages 3–4) | Default header (`#`/`##`) + `::left::`, `::right::`, `::bottom::` |
| `image-left` / `image-right` | Split 50/50 visual + content slide | `image: /path.svg`, `backgroundSize: cover` |
| `quote` / `fact` / `statement` | Callout quote, key statistic, or bold principle | `# Main Text` + supporting paragraph |
| `center` / `end` | Centered summary (`center`) & closing slide (`end`) | Default slot (defaults to `THANK YOU` on `end`) |

---
layout: end
---

THANK YOU
