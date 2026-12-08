const DEFAULT_CHAPTER_IMAGES: Record<number, string> = {
  1: "/images/hero-corredor.jpg",
  2: "/images/escena-salida.jpg",
  3: "/images/entrega-3.jpg",
  4: "/images/entrega-4.jpg",
  5: "/images/entrega-5.jpg",
  6: "/images/entrega-6.jpg",
  7: "/images/entrega-7.jpg",
  8: "/images/entrega-8.jpg",
  9: "/images/escena-carreta.jpg",
  10: "/images/entrega-10.jpg",
  11: "/images/entrega-11.jpg",
  12: "/images/entrega-12.jpg",
  13: "/images/entrega-13.jpg",
  14: "/images/escena-libreta.jpg",
};

export function getDefaultChapterImage(entregaNum: number): string {
  return DEFAULT_CHAPTER_IMAGES[entregaNum] || "/images/hero-corredor.jpg";
}

export function normalizeExternalImageUrl(rawUrl?: string | null): string {
  const trimmed = (rawUrl || "").trim();
  if (!trimmed) return "";

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return "";
    }

    // Google Drive sharing link -> direct image view link
    if (parsed.hostname === "drive.google.com") {
      const fileMatch = parsed.pathname.match(/\/file\/d\/([^/]+)/);
      if (fileMatch && fileMatch[1]) {
        return `https://drive.google.com/uc?export=view&id=${fileMatch[1]}`;
      }
      const idParam = parsed.searchParams.get("id");
      if (idParam) {
        return `https://drive.google.com/uc?export=view&id=${idParam}`;
      }
    }

    // Dropbox link -> raw image link
    if (parsed.hostname.endsWith("dropbox.com")) {
      parsed.searchParams.delete("dl");
      parsed.searchParams.set("raw", "1");
      return parsed.toString();
    }

    return parsed.toString();
  } catch {
    if (trimmed.startsWith("/")) return trimmed;
    return "";
  }
}

export function resolveChapterImage(
  entregaNum: number,
  customImageUrl?: string | null
): { src: string; isCustom: boolean } {
  const normalized = normalizeExternalImageUrl(customImageUrl);
  if (normalized) {
    return { src: normalized, isCustom: true };
  }
  return { src: getDefaultChapterImage(entregaNum), isCustom: false };
}
