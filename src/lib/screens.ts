import { assetPath } from "./asset";

const webp = new Set(["tasbih_mint", "hadits", "menu"]);

export function screenUrl(key: string) {
  return assetPath(`/assets/ss_${key}.${webp.has(key) ? "webp" : "jpg"}`);
}

// Use the compact copies in the masthead and spreads. Keep originals for the full gallery.
const compact = new Set(["home", "home_dark", "asbabun_nuzul", "quran_mushaf"]);
export function previewUrl(key: string) {
  return compact.has(key)
    ? assetPath(`/assets/ss_${key}_preview.webp`)
    : screenUrl(key);
}

export function numberLabel(index: number) {
  return String(index + 1).padStart(2, "0");
}
