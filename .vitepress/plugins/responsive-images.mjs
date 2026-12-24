import fs from "node:fs";
import { fileURLToPath } from "node:url";

const manifestPath = fileURLToPath(
  new URL("../image-manifest.json", import.meta.url)
);

let manifest = { sizes: "90vw", images: {} };
try {
  manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
} catch {
  // 没生成 manifest 时保持 VitePress 默认行为
}

function normalize(src) {
  if (!src) return "";
  return decodeURIComponent(src).replace(/^\.?\//, "");
}

export default function responsiveImages(md) {
  const render =
    md.renderer.rules.image ||
    ((tokens, idx, options, env, self) =>
      self.renderToken(tokens, idx, options));

  md.renderer.rules.image = (tokens, idx, options, env, self) => {
    const token = tokens[idx];
    const entry = manifest.images[normalize(token.attrGet("src"))];
    if (!entry) return render(tokens, idx, options, env, self);

    const esc = md.utils.escapeHtml;
    const attrs = [
      `src="${esc(token.attrGet("src") || "")}"`,
      `srcset="${esc(entry.srcset)}"`,
      `sizes="${esc(manifest.sizes)}"`,
    ];
    const alt = self.renderInlineAsText(token.children || [], options, env);
    if (alt) attrs.push(`alt="${esc(alt)}"`);
    const title = token.attrGet("title");
    if (title) attrs.push(`title="${esc(title)}"`);

    return `<ResponsiveImg ${attrs.join(" ")} />`;
  };
}