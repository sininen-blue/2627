---
theme: ./
title: CITEC-FSUU Slidev Theme Showcase
themeConfig:
  courseCode: CS 370
  faculty: NAME OF FACULTY
  facultyRole: CITEC FACULTY
---

# Computer Organization and Architecture

Understanding hardware from digital logic to microarchitecture

---
layout: section
---

# Title of Lesson

Introduction to Digital Logic & Microarchitecture

---
layout: subsection
subsection: SUBSECTION TITLE
---

# Title

::right::

- **Modular Slidev Layouts** — Replicates the official CITEC-FSUU template while supporting Markdown, LaTeX, and code blocks.
- **Backwards Compatible** — Works seamlessly with existing lecture decks (`default`, `center`, `two-cols`, `two-cols-header`) without altering slide content.
- **Light & Dark Ready** — Supports the crisp light CITEC canvas as well as `slidev export --dark`.

---
layout: two-cols-header
---

## Two-Column Header Layout

::left::

### Key Concepts

1. Fetch instructions from memory
2. Decode opcode and operands
3. Execute in the `ALU`

> Every operation performed by software can be built directly into hardware.

::right::

| Component | Latency |
| --- | --- |
| Register | `0.25 ns` |
| L1 Cache | `~1 ns` |
| Main Memory | `~80 ns` |

```python
def cycles_lost(mem_ns=80, clk_ns=0.25):
    return int(mem_ns / clk_ns)
```

---

## References

(Provide your sources in APA 7th Edition format, both physical and electronic)

- Tanenbaum, A. S., & Austin, T. (2013). *Structured computer organization* (6th ed.). Pearson.
- Father Saturnino Urios University — College of Information Technology, Entertainment, and Computing.

---

```ts {all|1-5|7-11}
// Blank branded canvas (no top heading -> full vertical space like PDF Page 5)
interface CourseSlide {
  code: string
  title: string
  college: 'CITEC'
}

export function formatCourse(slide: CourseSlide): string {
  return `${slide.code}: ${slide.title} (${slide.college})`
}
```
