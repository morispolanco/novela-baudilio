export function normalizeExternalComicUrl(raw?: string | null): string {
  let trimmed = (raw || "").trim();
  if (!trimmed) return "";

  if (!/^https?:\/\//i.test(trimmed) && !trimmed.startsWith("/")) {
    if (/^[a-z0-9.-]+\.[a-z]{2,}/i.test(trimmed)) {
      trimmed = `https://${trimmed}`;
    } else {
      return "";
    }
  }

  // Google Drive share link -> direct download link
  const driveFileMatch = trimmed.match(/drive\.google\.com\/file\/d\/([^/?#]+)/i);
  if (driveFileMatch?.[1]) {
    return `https://drive.google.com/uc?export=download&id=${driveFileMatch[1]}`;
  }

  const driveOpenMatch = trimmed.match(/drive\.google\.com\/open\?id=([^&#]+)/i);
  if (driveOpenMatch?.[1]) {
    return `https://drive.google.com/uc?export=download&id=${driveOpenMatch[1]}`;
  }

  // Dropbox link -> force download dl=1
  if (/dropbox\.com/i.test(trimmed)) {
    if (/[?&]dl=0/i.test(trimmed)) {
      return trimmed.replace(/([?&])dl=0/i, "$1dl=1");
    }
    if (!/[?&]dl=1/i.test(trimmed)) {
      return trimmed + (trimmed.includes("?") ? "&dl=1" : "?dl=1");
    }
  }

  return trimmed;
}
