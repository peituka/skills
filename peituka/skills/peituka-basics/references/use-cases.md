# Use-Case Guidance

Per-use-case composition rules, ratio guidance, and a proven prompt skeleton. Skeletons are starting structures, not fill-in-the-blank templates — always ground them in the actual content.

## article_visual · 文章配图

Editorial hero image that visually summarizes the article's core idea. Leave calm negative space; avoid embedded paragraphs of text.

- Ratio: 16:9 (hero), 3:2 (inline). Quality: medium-high.
- The image must express the article's **one core idea**, not decorate its topic. "AI 效率工具长文" → a calm desk scene with subtle AI cues, not a robot collage.
- Reserve a title zone when the platform overlays the headline (most blog/newsletter layouts do).
- Concept pieces (复利、心流、护城河…) work best as a single visual metaphor in `minimal` or `flat_illustration` style: one object, one action, generous whitespace.

Skeleton: *An editorial hero image for an article about {core idea}, {concrete scene expressing the idea}, {lighting}, {2-3 color anchors}, generous whitespace, title zone reserved on the {side}, 16:9.*

Example (from the Peituka template gallery): "An editorial hero image for a longform article about AI productivity tools, a clean desk scene, soft natural window light, blue-gold accents, generous whitespace, title zone reserved on the right, 16:9"

## social_post · 社媒配图

Scroll-stopping square/vertical visual with a single bold focal point and room for a short caption overlay.

- Ratio: 1:1 (feed), 4:5 (portrait feed), 9:16 (story). Match the target platform; ask only if the platform is unknown and matters.
- One focal object, high recognizability at feed size, centered or rule-of-thirds title zone.
- Warm gradients and strong still-life focal points test well for lifestyle topics.

Skeleton: *Social {ratio} cover about {topic}, {palette/gradient}, a strong focal {object/scene}, high recognizability, {centered/offset} title zone reserved, {ratio}.*

## generic_thumbnail · 通用缩略图

Clean, high-clarity thumbnail with one clear subject and strong readability at small sizes.

- Test mentally at 200px wide: if the subject isn't instantly readable, simplify.
- No fine detail, no more than 2 visual layers.

## youtube_thumbnail · YouTube 缩略图

High-CTR thumbnail: dramatic lighting, exaggerated expression or focal object, high contrast, a clear zone reserved for a 2-5 word headline.

- Ratio: 16:9 only. Quality: high. Generate 2-3 distinct options by default — thumbnails are an A/B decision, not a single deliverable.
- Contrast is the CTR lever: subject vs background, warm vs cool, big vs small.
- If a face is involved: exaggerated but credible expression, eyes toward camera or the title zone.
- Headline zone: left or right third, sized for 2-5 words in a heavy font. If baking text in, keep it under 5 words and demand a bold sans-serif look.

Skeleton: *High-CTR YouTube thumbnail for a video about {topic}, {subject with exaggerated expression / dramatic focal object}, dramatic {lighting}, high contrast {warm/cool} palette, clean {left/right} third reserved for a bold 3-word headline, 16:9.*

## video_end_card · 视频结尾图

End card with a clear empty zone for subscribe/follow CTA elements and channel branding; balanced, not busy.

- The empty zone is the product: platforms overlay subscribe buttons and video suggestions there. Typically reserve the right half or lower-right quadrant.
- Keep the visual side calm so overlaid UI stays legible.

## product_visual · 产品配图

Studio-grade product photography: clean background, premium lighting, accurate materials, e-commerce ready.

- Ratio: 1:1 (listing), 3:2 (banner). Quality: high. Style: `product_clean` unless told otherwise.
- Material accuracy beats drama: name the materials ("brushed aluminum", "matte ceramic") so the model renders them believably.
- With a product reference image: role = `subject`, preserve label/shape/color identity explicitly; change only environment and lighting.

Skeleton: *Studio product photograph of {product}, {background: seamless white / textured stone / lifestyle scene}, {lighting: soft box / directional golden hour}, accurate {materials}, premium e-commerce quality, {ratio}.*

## ad_creative · 广告素材

Conversion-focused creative with a strong value-proposition focal area and space for headline + CTA button.

- Ratio follows placement: 1:1/4:5 feed, 9:16 story, 16:9 display. Ask for the placement if unknown — it changes the layout.
- Two reserved zones: headline (top or left) and CTA button (bottom). Say both in the prompt.
- The focal image should demonstrate the benefit, not just show the product.

## poster · 海报

Cinematic poster composition with strong vertical hierarchy and a dedicated title region near the top or bottom.

- Ratio: 4:5 or 9:16. Quality: high.
- Vertical hierarchy: sky/negative space → focal subject → ground/detail band. Title region gets ~20-25% of the height.
- Event posters usually need baked-in text (event name, date): keep it to title + one line, specify font feel ("heavy modern sans-serif", "elegant serif"), and double-check spelling in verification — rendered-text typos are the top poster failure.

## ppt_visual · PPT 配图

Minimal, abstract concept visual suitable as a presentation slide background; low visual noise.

- Ratio: 16:9. Style: `minimal`. Low contrast overall so foreground slide text stays readable.
- Abstract > literal: gradients, geometric forms, subtle metaphors. Never render text.
- For a deck set, keep one palette and one visual language across all slides; vary only the metaphor.
