export function extractYouTubeId(rawUrl?: string | null): string {
  const trimmed = (rawUrl || "").trim();
  if (!trimmed) return "";

  const patterns = [
    /(?:youtu\.be\/|youtube\.com\/watch\?v=|youtube\.com\/embed\/|youtube\.com\/v\/|youtube\.com\/shorts\/|youtube\.com\/live\/)([A-Za-z0-9_-]{6,})/,
    /[?&]v=([A-Za-z0-9_-]{6,})/,
  ];

  for (const pat of patterns) {
    const match = trimmed.match(pat);
    if (match && match[1]) {
      return match[1].slice(0, 20);
    }
  }
  return "";
}

export function getYouTubeEmbedUrl(rawUrl?: string | null): string {
  const id = extractYouTubeId(rawUrl);
  if (!id) return "";
  return `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1`;
}

export function getYouTubeWatchUrl(rawUrl?: string | null): string {
  const id = extractYouTubeId(rawUrl);
  if (id) return `https://www.youtube.com/watch?v=${id}`;
  return (rawUrl || "").trim();
}
