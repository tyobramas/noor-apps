// Run from noor-web when the app updates its offline library. The static site
// only needs the catalog and artwork, never the actual hadith database.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { join } from "node:path";

const assets = process.argv[2] ?? "../assets";
const data = join(assets, "data/hadith_offline");
const manifest = JSON.parse(readFileSync(join(data, "manifest.json"), "utf8"));
const covers = "public/assets/hadith";
mkdirSync(covers, { recursive: true });

const catalog = manifest.map(({ slug, total }) => {
  if (!/^[a-z-]+$/.test(slug)) throw Error("Invalid book slug");
  const book = JSON.parse(gunzipSync(readFileSync(join(data, slug + ".json.gz"))));
  if (book.slug !== slug || !total || book.items.length !== total ||
      book.items.some(([n, ar, id], i) => n !== i + 1 || !ar?.trim() || !id?.trim())) {
    throw Error("Check offline data for " + slug);
  }
  const image = slug === "abu-dawud" ? "abu_daud" : slug.replaceAll("-", "_");
  copyFileSync(join(assets, "images/hadith", image + ".jpg"), join(covers, slug + ".jpg"));
  return [slug, total];
});
writeFileSync("src/lib/hadith-counts.json", JSON.stringify(Object.fromEntries(catalog), null, 2) + "\n");
