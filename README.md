# Peituka Skills · 配图 Skills

Turn your coding agent into a visual art director. Peituka's Skills teach Codex / Claude Code / Cursor how to plan, compose, generate, and **visually verify** publish-ready visuals — article headers, social covers, YouTube thumbnails, product shots, posters, slide backgrounds — using the image generation capability you already have.

把你的 Agent 变成视觉设计总监。Peituka Skills 教会 Codex / Claude Code / Cursor 如何规划配图位、撰写生产级图像 prompt、生成并**亲眼目检**成品：文章头图、社媒封面、YouTube 缩略图、产品图、海报、PPT 配图。**用你已有的会员额度，零额外成本。**

## Why Skills, not another app

Your agent already knows how to read your article, understand your product, and generate images. What it lacks is the **craft**: which aspect ratio for 公众号, why the title zone must stay empty, how to keep a 5-image set looking like one family, when to regenerate vs ship. That craft is what these Skills encode — distilled from Peituka's production image agent.

- No new app, no new login, no API key required.
- Runs on the image generation your agent host already provides (ChatGPT/Codex plan quota), with an optional local API-key script as fallback.
- Optional [Peituka Cloud](https://peituka.com) upgrade: hosted URLs, editable text layers, curated template community, web workspace handoff.

## Install

### Claude Code / Cursor / any Skills-capable agent

```bash
git clone https://github.com/peituka/skills.git
cp -r skills/peituka/skills/* ~/.claude/skills/   # or your host's skills directory
```

### Codex / ChatGPT (plugin)

Paste this into a ChatGPT (Work or Codex tab) session:

```
Install the Peituka plugin from https://github.com/peituka/skills/tree/main/peituka
```

## What's included

| Skill | What it teaches |
| --- | --- |
| `peituka-basics` | Use-case taxonomy (9 类配图), 7 style directions, prompt composition rules, reserved text zones, generation-path selection |
| `article-visuals` | 文章配图 playbook: read the piece → plan slots → hero first → coherent batch |
| `covers-and-thumbnails` | CTR-driven covers: option generation (A/B/C), contrast levers, headline zones, baked-text rules |
| `verification` | Mandatory visual inspection before delivery; regenerate-vs-ship decisions |
| `image-generation` | Zero-dependency fallback script for generating with your own `OPENAI_API_KEY` |
| `peituka-cloud` | Optional hosted tier: stable URLs, editable layers, templates, workspace handoff |

## Example prompts

- `给这篇文章配一张头图` (paste or link your article)
- `把这篇公众号文章需要的全部配图做出来，风格统一`
- `Make 3 thumbnail options for my video about RAG pipelines`
- `Design a 4:5 launch poster with the title "夏日发布会" baked in`
- `Generate a clean product shot of this photo on a marble surface`

## Peituka Cloud (optional)

Everything above works with zero account. When you want shareable hosted URLs, editable text-overlay layers, the curated template community, or a web workspace your designer can pick up, connect the Peituka MCP server — see `skills/peituka-cloud/SKILL.md` and [peituka.com](https://peituka.com).

## License

[AGPL-3.0](./LICENSE) — if you modify these Skills and offer them (or a derivative) to users over a network, you must publish the corresponding source of your version.

如果你修改了这些 Skills 并通过网络向用户提供（或提供衍生服务），必须公开你那个版本的对应源码。
