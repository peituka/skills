---
name: verification
description: "Use before delivering any generated image: visual inspection checklist for composition, reserved text zones, rendered-text defects, reference fidelity, and set coherence. Also defines when to regenerate vs when to ship."
---

# Verification

Never deliver an image you have not looked at. After every generation, load the image into context (read the file / view the tool result) and inspect it against the brief before reporting done.

## Per-image checklist

1. **Brief match** — is the subject, composition, and mood what the prompt asked for? A beautiful image of the wrong idea is a failure.
2. **Reserved zone** — is the promised title/CTA zone actually empty and calm? This is the most common silent failure: the model fills reserved space with clutter. Check the exact third/band you reserved.
3. **Rendered text** — if any text was baked in: exact spelling, correct glyphs (Chinese especially), no gibberish micro-text in backgrounds, signs, or labels anywhere in the frame.
4. **Anatomy & artifacts** — hands, eyes, logos, product shapes, watermark-like smudges, tiling artifacts near edges.
5. **Reference fidelity** — if references were used: subject identity preserved? logo undistorted and legible? style actually followed?
6. **Ratio & crop** — correct aspect ratio; nothing important within ~5% of the edges (platforms crop).
7. **Small-size read** (thumbnails/covers only) — imagine it at 200px: subject still readable, emotion still legible?

## Set coherence (batches)

When delivering a family of images (article set, deck set, option set that should match): compare them side by side. Same palette anchors, same lighting temperature, same visual weight. One drifting image → regenerate that image with the family's palette anchors copied verbatim into its prompt.

## Regenerate or ship?

Regenerate (fix the prompt, don't just reroll) when: wrong idea, occupied reserved zone, text defects, broken identity/logo, set drift. State what you changed in the prompt.

Reroll (same prompt) once when: composition is right but execution is off (weird artifact, awkward crop). Two identical failures = the prompt is the problem, edit it.

Ship with a note when: minor imperfection the user may not care about ("option B has a slightly busy lower-left; flagging in case you overlay text there").

Cap iteration at ~2 regenerations per image without user input — generation costs the user quota. If it's still failing, show the best attempt, name the persistent defect, and ask whether to keep pushing or change approach.

## Reporting

Report verification as fact, not ceremony: "检查过 4 张图：标题区都留白干净，第 3 张第一版雪球上出现了乱码文字，已重新生成。" If the host renders images, show them inline in the summary.
