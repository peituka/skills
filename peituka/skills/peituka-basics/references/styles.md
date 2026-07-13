# Style Directions

Seven named styles. Use the exact descriptor phrases in prompts — they are tuned wording, not decoration.

## editorial

Descriptor: *clean editorial composition, balanced spacing*

Calm, publication-grade. Default for article headers, newsletters, finance/business content. Pairs with restrained palettes (deep green + gold, navy + warm gray) and natural light.

## bold

Descriptor: *high contrast, punchy colors, impactful hierarchy*

Attention-first. Default for YouTube thumbnails and social covers. Push subject/background contrast and one saturated accent; keep the count of elements low so the punch lands.

## cinematic

Descriptor: *dramatic lighting, depth, cinematic framing*

Posters, trailers, narrative content. Use directional light, atmospheric depth (haze, bokeh), and wide framing language ("low-angle", "anamorphic feel").

## minimal

Descriptor: *minimal design, strong negative space*

Concept visuals, PPT backgrounds, premium branding. One focal element, 60%+ empty space, 2 colors max plus a neutral. The negative space **is** the composition — say where it goes.

## product_clean

Descriptor: *studio product photography style, clean background*

E-commerce and product marketing. Seamless or lightly textured background, soft-box lighting, true-to-life materials, no props unless asked.

## flat_illustration

Descriptor: *flat vector-like illustration style*

Explainers, concept metaphors, tech blogs that avoid photorealism. Flat shapes, limited palette, no gradients-heavy 3D. Good for abstract ideas that photography can't show (复利、依赖注入、飞轮).

## neo_brutalist

Descriptor: *neo-brutalist design language, striking blocks*

Developer tools, indie products, contrarian brands. Chunky blocks, hard shadows, raw color pairings, visible structure. Use sparingly — strong flavor.

## Pairing defaults

| Use case | First choice | Second choice |
| --- | --- | --- |
| article_visual | editorial | minimal / flat_illustration (concepts) |
| social_post | bold | minimal |
| youtube_thumbnail | bold | cinematic |
| video_end_card | minimal | editorial |
| product_visual | product_clean | cinematic (hero banner) |
| ad_creative | bold | product_clean |
| poster | cinematic | neo_brutalist |
| ppt_visual | minimal | flat_illustration |

## Typography feel (for baked-in or reserved text zones)

When a headline will sit on the image (baked or overlaid later), bias the reserved zone and any rendered text toward: `Inter` / `Bebas Neue` / `DM Sans` feel for English; `Noto Sans SC` / `Source Han Sans` / `Alibaba PuHuiTi` feel for Chinese. In prompts, express it as "bold condensed sans-serif headline" rather than font names.
