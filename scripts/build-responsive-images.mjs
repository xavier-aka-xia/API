import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "src", "public");
const OUT_DIR = path.join(PUBLIC_DIR, "r");
const MANIFEST = path.join(ROOT, ".vitepress", "image-manifest.json");

// 目标宽度：480/688/1032/1376/1760
// 688 是 VitePress 正文列宽，1376 对应 688 的 2 倍屏，1760 留给 880 全宽布局
const TARGET_WIDTHS = [480, 688, 1032, 1376, 1760];
const SIZES = "(max-width: 768px) 90vw, 688px";

const configText = await fs.readFile(
  path.join(ROOT, ".vitepress", "config.mjs"),
  "utf8"
);
const baseMatch = configText.match(/base\s*:\s*["']([^"']+)["']/);
if (!baseMatch) throw new Error("没有在 config.mjs 里找到 base");
const base = baseMatch[1].endsWith("/") ? baseMatch[1] : baseMatch[1] + "/";

await fs.mkdir(OUT_DIR, { recursive: true });

const files = (await fs.readdir(PUBLIC_DIR, { withFileTypes: true }))
  .filter((d) => d.isFile() && /\.(png|jpe?g)$/i.test(d.name))
  .map((d) => d.name)
  .sort();

const images = {};
let generated = 0;
let skipped = 0;

for (let i = 0; i < files.length; i++) {
  const name = files[i];
  const srcPath = path.join(PUBLIC_DIR, name);
  const meta = await sharp(srcPath).metadata();
  const width = meta.width;
  const height = meta.height;
  if (!width || !height) {
    skipped++;
    continue;
  }

  const srcStat = await fs.stat(srcPath);
  const candidates = [];
  for (const w of TARGET_WIDTHS) {
    if (w < width) {
      const outName = `${name}.${w}.png`;
      const outPath = path.join(OUT_DIR, outName);
      const outStat = await fs.stat(outPath).catch(() => null);
      if (!outStat || outStat.mtimeMs < srcStat.mtimeMs) {
        await sharp(srcPath)
          .resize({ width: w, withoutEnlargement: true })
          .png({ compressionLevel: 9, adaptiveFiltering: true })
          .toFile(outPath);
        generated++;
      } else {
        skipped++;
      }
      candidates.push({ w, url: `/r/${encodeURI(outName)}` });
    }
  }

  // 原图本身也作为一个候选（只在不大于最大目标宽度时）
  if (width <= TARGET_WIDTHS[TARGET_WIDTHS.length - 1]) {
    candidates.push({ w: width, url: `/${encodeURI(name)}` });
  }

  candidates.sort((a, b) => a.w - b.w);
  const dedup = [];
  for (const c of candidates) {
    if (!dedup.length || dedup[dedup.length - 1].w !== c.w) dedup.push(c);
  }

  if (dedup.length > 1) {
    images[name] = {
      width,
      height,
      srcset: dedup.map((c) => `${c.url} ${c.w}w`).join(", "),
    };
  }

  if ((i + 1) % 20 === 0) {
    console.log(`processed ${i + 1}/${files.length}, variants=${generated}`);
  }
}

await fs.writeFile(
  MANIFEST,
  JSON.stringify({ base, sizes: SIZES, images }, null, 2) + "\n",
  "utf8"
);

console.log(
  `done: ${files.length} source images, ${Object.keys(images).length} with srcset, ${generated} variants, ${skipped} skipped`
);
console.log(`manifest: ${path.relative(ROOT, MANIFEST)}`);