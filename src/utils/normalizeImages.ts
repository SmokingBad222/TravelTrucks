type ImgObj = { original?: string; thumb?: string; url?: string; src?: string };

export function pickImageUrl(v: unknown): string {
  if (typeof v === "string") return v;

  if (v && typeof v === "object") {
    const o = v as ImgObj;
    return o.original ?? o.url ?? o.src ?? o.thumb ?? "";
  }

  return "";
}

export function normalizeImages(list: unknown): string[] {
  if (!Array.isArray(list)) return [];

  return list
    .map(pickImageUrl)
    .filter((x): x is string => typeof x === "string" && x.length > 0);
}
