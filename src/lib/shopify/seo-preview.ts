import type { ShopifySeo } from "./shopify-types";

/**
 * DEVELOPMENT-ONLY preview of proposed collection SEO, read from a local CSV
 * (columns `handle`, `seo_title`, `seo_description`) before it is written to Shopify.
 *
 * Inert unless BOTH hold:
 *  - running under `next dev` (Next.js inlines NODE_ENV as "production" in builds, so this
 *    whole branch is dead code in any production bundle), and
 *  - SEO_PREVIEW_CSV points at the CSV (set only in a local, git-ignored .env.development.local,
 *    which `next build` / `next start` never load).
 *
 * A handle missing from the CSV returns undefined, so the page falls back to Shopify's own SEO.
 */
let cache: { path: string; mtimeMs: number; rows: Map<string, ShopifySeo> } | null = null;

export async function previewCollectionSeo(handle: string): Promise<ShopifySeo | undefined> {
  if (process.env.NODE_ENV !== "development") return undefined;
  const path = process.env.SEO_PREVIEW_CSV;
  if (!path) return undefined;

  const { readFileSync, statSync } = await import("node:fs");
  const { mtimeMs } = statSync(path);
  if (!cache || cache.path !== path || cache.mtimeMs !== mtimeMs) {
    cache = { path, mtimeMs, rows: parseSeoCsv(readFileSync(path, "utf8")) };
  }
  return cache.rows.get(handle);
}

function parseSeoCsv(text: string): Map<string, ShopifySeo> {
  const [header, ...rows] = parseCsv(text.replace(/^\uFEFF/, ""));
  const col = (name: string) => {
    const i = header.indexOf(name);
    if (i < 0) throw new Error(`SEO preview CSV is missing the "${name}" column`);
    return i;
  };
  const [h, t, d] = [col("handle"), col("seo_title"), col("seo_description")];
  return new Map(rows.filter((r) => r[h]).map((r) => [r[h], { title: r[t], description: r[d] }]));
}

/** Minimal RFC 4180 parser: quoted fields, doubled quotes, commas and newlines inside quotes. */
function parseCsv(text: string): string[][] {
  const out: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      out.push(row);
      row = [];
      field = "";
    } else field += c;
  }
  if (field || row.length) {
    row.push(field);
    out.push(row);
  }
  return out;
}
