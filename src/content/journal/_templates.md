# Journal Authoring Templates

Create a new `.mdx` file in `src/content/journal/` with one of the four formats below.
Set `publicationState: private` or `draft` while still developing thoughts; only `published` and `archived` appear on the live site.

## Format Distinctions
1. `article` (**Published Articles**) — Well-structured, developed ideas ready to share publicly.
2. `insight` (**Insights & Perspectives**) — Personal analysis, observations, and cross-disciplinary interpretations.
3. `learning-note` (**Learning Notes**) — Concepts, summaries, and frameworks currently being studied.
4. `open-question` (**Open Questions**) — Unfinished thoughts, hypotheses, and questions worth investigating.

```yaml
---
title: "Your Entry Title"
summary: "Concise one-sentence summary."
lang: en
format: learning-note # article | insight | learning-note | open-question
category: "Systems Thinking & Practical Execution"
publicationState: draft # private | draft | published | archived
epistemicLevel: "Learning" # Established Expertise | Practical Experience | Learning | Exploring | Aspiring | Perspective
publishedAt: 2026-12-16
relatedTopics:
  - agriculture-and-agribusiness
relatedInitiatives: []
featured: false
---
```
