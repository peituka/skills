---
name: covers-and-thumbnails
description: "Use for CTR-driven visuals: YouTube thumbnails, video covers, 视频封面, social post covers, podcast episode art, video end cards, and A/B thumbnail options. Covers option generation, contrast levers, headline zones, and baked-in text rules."
---

# Covers & Thumbnails

Read `peituka-basics` first. This skill is for visuals whose job is **getting the click**: YouTube thumbnails, social covers, episode art, end cards.

## The mindset shift

An article visual serves the reader who already arrived; a thumbnail competes in a feed against twenty neighbors at 200px wide. Every decision optimizes for: readable at small size, emotionally legible in under a second, and honest enough not to feel like bait.

## Workflow

### 1. Extract the click-worthy angle

From the video script/title/topic, find the ONE tension that earns a click: a surprising claim, a before/after, a forbidden thing, a big number. The thumbnail visualizes the tension, the title verbalizes it — they must not say the same thing twice.

If the user gives only a topic ("我的视频是讲 RAG 的"), propose 2-3 angles in one line each and let them pick; the angle is a load-bearing user decision.

### 2. Always generate options

Default to **3 distinct options**, not 3 variations of one idea. Vary the mechanism, not the seed:

- Option A: face/subject + exaggerated emotion
- Option B: object/metaphor + dramatic scale or contrast
- Option C: bold graphic/typography-led composition

Tell the user options are coming before you burn generation quota on three images.

### 3. Compose with the CTR levers

Per-prompt requirements on top of `peituka-basics` rules:

- **Contrast is the lever**: subject vs background separation, warm-vs-cool split, one saturated accent color. Say it explicitly ("subject rim-lit warm orange against desaturated teal background").
- **Headline zone**: reserve the left or right third for 2-5 words in a heavy font. State which third. Keep the focal subject's eyes or vector pointing at that zone.
- **Small-size test in the prompt**: "one dominant subject filling 40-60% of frame, no fine background detail".
- **Faces**: exaggerated but credible expression; eyes to camera or to the headline zone. With a subject reference photo, preserve identity explicitly (role = `subject`).

### 4. Baked-in text: only when asked, and short

Prefer reserved zones — creators overlay their own title styles. If the user wants text baked in:

- Max 5 words (zh: 2-8 字). Give the exact text in quotes in the prompt.
- Specify the type feel: "heavy condensed sans-serif, white with strong drop shadow".
- Spelling/glyph check is mandatory in verification; regenerate on any text defect. Chinese glyph errors are common — inspect at full size.

### 5. Verify like a viewer

Run the `verification` skill, plus thumbnail-specific checks: squint-readable? emotion legible? headline zone actually empty? any accidental gibberish text? Then deliver options labeled A/B/C with one-line rationale each, so the user can choose or A/B test.

## End cards (视频结尾图)

Same pipeline, opposite goal — the end card must stay calm because platform UI (subscribe button, next-video tiles) overlays it. Reserve the right half or lower-right quadrant as genuinely empty space, keep branding on the calm left, `minimal` or `editorial` style, no competing focal drama.

## Platform ratios

| Target | Ratio |
| --- | --- |
| YouTube thumbnail / cover | 16:9 |
| B 站封面 | 16:9 (safe for 16:10 crop — keep edges clean) |
| 公众号头条封面 | 2.35:1 (compose 16:9, keep vertical center safe) |
| 小红书 / Instagram feed | 4:5 or 1:1 |
| Story / Shorts / 抖音 | 9:16 |
| Podcast episode art | 1:1 |
