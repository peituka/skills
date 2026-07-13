---
name: image-generation
description: "Use when the session has no built-in image generation capability and images must be generated via the user's own OpenAI API key from the shell. Bundles a zero-dependency Node script for generation and reference-image edits."
---

# Image Generation (API-key fallback)

Only use this path when `peituka-basics` path 1 (host-native image generation) is unavailable. It spends the user's own OpenAI API credits — tell the user before the first call and before any batch.

## Requirements

- Node.js 20+ on PATH.
- `OPENAI_API_KEY` in the environment. If missing, ask the user to export it; never ask them to paste the key into chat.

## Usage

Script: [scripts/generate.mjs](scripts/generate.mjs). Run it from this skill's directory or by absolute path.

```bash
node scripts/generate.mjs \
  --prompt "An editorial hero image for ... , title zone reserved on the right, 16:9" \
  --ratio 16:9 \
  --quality medium \
  --count 1 \
  --out ./out/article-hero
```

With reference images (switches to the image-edit endpoint; order matters, mention roles in the prompt):

```bash
node scripts/generate.mjs \
  --prompt "Place the product (reference #1, preserve label) on a marble surface ..." \
  --ref ./product.png --ref ./style.jpg \
  --ratio 1:1 --quality high --out ./out/product-shot
```

Flags: `--prompt` (required) · `--ratio` `1:1|16:9|9:16|4:5|3:2` (default 16:9) · `--quality` `low|medium|high|auto` (default medium) · `--count` 1-4 (default 1) · `--ref` repeatable file path · `--out` output path prefix (default `./peituka-out/image`) · `--model` (default `gpt-image-2`, or env `PEITUKA_IMAGE_MODEL`)

Output: `<out>-1.png`, `<out>-2.png`, … The script prints one JSON line with the written file paths; read those files to verify (see `verification` skill).

## Cost discipline

- Default `--quality medium`; use `high` only for final deliverables (thumbnails, posters, product shots) — it costs roughly 2-3x.
- Iterate composition at `low`/`medium`, then regenerate the winner at `high`.
- Announce batch size and quality before running a multi-image batch.
