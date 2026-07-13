---
name: article-visuals
description: "Use when illustrating an article, blog post, newsletter, 公众号文章, or documentation page — a hero/header image, inline concept images, or the complete visual set for one piece of writing. Covers reading the piece, planning image slots, and producing a coherent visual family."
---

# Article Visuals · 文章配图

Read `peituka-basics` first for prompt rules, styles, and generation-path selection. This skill is the playbook for illustrating one piece of writing end to end.

## Workflow

### 1. Read the actual piece

Never illustrate from the title alone. Read the full text (or the draft/outline the user has). Extract:

- **The core argument** — one sentence. The hero image expresses this, not the topic keyword.
- **Section-level ideas** that deserve inline images: concrete metaphors, before/after contrasts, processes, data stories.
- **Audience language** (zh/en) — controls any rendered text and tips the aesthetic.
- **Platform** — 公众号 (hero 2.35:1 or 16:9, square share card), Medium/blog (16:9 hero), newsletter (16:9, calm), docs (3:2 inline). Infer from context; the user saying "公众号" settles it.

If the user gives a URL and you can fetch it, fetch it. If you cannot access the content at all, ask for a paste — that is load-bearing.

### 2. Plan the slot list

Propose a compact plan before generating anything (batch work = one confirmation, then run):

```
配图方案（4 张，风格统一为 editorial，蓝金色系）:
1. 头图 16:9 — 核心论点「AI 不会取代你，用 AI 的人会」→ 人机并肩的工作台场景，右侧留标题区
2. 小节图 3:2 — 「复利效应」→ minimal 雪球滚坡概念图
3. 小节图 3:2 — 「工具栈对比」→ flat_illustration 双栏对比
4. 分享卡 1:1 — 头图同场景重构图，居中留标题区
```

Slot rules:

- Hero: always 1. Inline: only for sections where an image adds understanding, not decoration — typically every 800-1200 words, skip freely.
- A share card (1:1 or 4:5) is worth proposing for 公众号/social distribution; same visual family as the hero.
- The whole set shares ONE style + ONE palette (state both in the plan). Per-slot styles may vary only between adjacent styles (editorial ↔ minimal ↔ flat_illustration), never editorial + neo_brutalist in one set.

### 3. Establish the hero first

Generate the hero image alone, inspect it (see `verification`), and show the user. The hero locks the family's palette, lighting, and mood. Batch the remaining slots only after the hero is right — regenerating one hero is cheap; regenerating a mismatched set of five is not.

For inline slots, reuse the hero's palette anchors verbatim in every prompt ("deep blue base with gold highlights" appears in all of them).

### 4. Batch the rest

One prompt per slot, composed per `peituka-basics` rules. Concept sections almost always want `minimal` or `flat_illustration` with a single visual metaphor:

> "Minimal flat illustration, a glowing snowball rolling down a gentle slope and growing to symbolize compounding, deep blue base with gold highlights, single focal point, generous whitespace, 16:9"

The metaphor must come from the article's own imagery when it has any (the author's metaphors beat invented ones).

### 5. Verify and deliver

Inspect every image against its slot brief (`verification` skill). Check specifically for family coherence: put the set side by side mentally — same palette? same weight? Deliver with slot labels and filenames matching the plan (`01-hero-16x9.png`, `02-snowball-3x2.png`…), and remind the user which zones were reserved for titles.

## Common traps

- **Topic-keyword imagery**: "文章讲 AI" → robot with glowing brain. Ban this. Illustrate the argument, not the keyword.
- **Text creep**: article visuals need zero rendered text. Reserve zones instead.
- **Style drift in batches**: caused by omitting the shared palette anchors from later prompts. Copy them into every prompt.
- **Illustrating every section**: a 2000-word post rarely needs more than hero + 1-2 inline. More images = diluted piece.
