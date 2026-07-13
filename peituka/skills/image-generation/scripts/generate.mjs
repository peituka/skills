#!/usr/bin/env node
// Zero-dependency image generation via the OpenAI Images API.
// Requires Node 20+ (global fetch/FormData/Blob) and OPENAI_API_KEY.

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, extname, resolve } from "node:path";

const RATIO_TO_SIZE = {
  "1:1": "1024x1024",
  "16:9": "1536x1024",
  "3:2": "1536x1024",
  "9:16": "1024x1536",
  "4:5": "1024x1536"
};

const MIME_BY_EXT = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp"
};

function parseArgs(argv) {
  const args = { refs: [] };
  for (let i = 0; i < argv.length; i++) {
    const key = argv[i];
    const next = () => {
      i += 1;
      if (i >= argv.length) fail(`Missing value for ${key}`);
      return argv[i];
    };
    switch (key) {
      case "--prompt": args.prompt = next(); break;
      case "--ratio": args.ratio = next(); break;
      case "--quality": args.quality = next(); break;
      case "--count": args.count = Number(next()); break;
      case "--ref": args.refs.push(next()); break;
      case "--out": args.out = next(); break;
      case "--model": args.model = next(); break;
      default: fail(`Unknown flag: ${key}`);
    }
  }
  return args;
}

function fail(message) {
  console.error(`[generate] ${message}`);
  process.exit(1);
}

const args = parseArgs(process.argv.slice(2));

if (!process.env.OPENAI_API_KEY) fail("OPENAI_API_KEY is not set.");
if (!args.prompt?.trim()) fail("--prompt is required.");

const ratio = args.ratio ?? "16:9";
const size = RATIO_TO_SIZE[ratio];
if (!size) fail(`Unsupported --ratio ${ratio}. Use one of: ${Object.keys(RATIO_TO_SIZE).join(", ")}`);

const quality = args.quality ?? "medium";
if (!["low", "medium", "high", "auto"].includes(quality)) fail(`Unsupported --quality ${quality}.`);

const count = Number.isInteger(args.count) ? args.count : 1;
if (count < 1 || count > 4) fail("--count must be 1-4.");

const model = args.model ?? process.env.PEITUKA_IMAGE_MODEL ?? "gpt-image-2";
const outPrefix = resolve(args.out ?? "./peituka-out/image");

async function callApi() {
  const headers = { authorization: `Bearer ${process.env.OPENAI_API_KEY}` };

  if (args.refs.length === 0) {
    const res = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: { ...headers, "content-type": "application/json" },
      body: JSON.stringify({ model, prompt: args.prompt, size, quality, n: count })
    });
    return res;
  }

  const form = new FormData();
  form.set("model", model);
  form.set("prompt", args.prompt);
  form.set("size", size);
  form.set("quality", quality);
  form.set("n", String(count));
  for (const refPath of args.refs) {
    const buffer = await readFile(refPath).catch(() => fail(`Cannot read reference image: ${refPath}`));
    const mime = MIME_BY_EXT[extname(refPath).toLowerCase()] ?? "image/png";
    form.append("image[]", new Blob([buffer], { type: mime }), refPath.split("/").pop());
  }
  return fetch("https://api.openai.com/v1/images/edits", { method: "POST", headers, body: form });
}

const res = await callApi();
if (!res.ok) {
  const body = await res.text();
  fail(`API error ${res.status}: ${body.slice(0, 500)}`);
}

const payload = await res.json();
const items = payload.data ?? [];
if (items.length === 0) fail("API returned no images.");

await mkdir(dirname(outPrefix), { recursive: true });

const files = [];
for (const [index, item] of items.entries()) {
  if (!item.b64_json) continue;
  const filePath = `${outPrefix}-${index + 1}.png`;
  await writeFile(filePath, Buffer.from(item.b64_json, "base64"));
  files.push(filePath);
}

if (files.length === 0) fail("API response contained no image payloads.");

console.log(JSON.stringify({ model, size, quality, count: files.length, files }));
