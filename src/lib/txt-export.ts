import type { Chapter, SiteSettings } from "@/types";

/**
 * Elimina los marcadores de encabezado Markdown ("### ") al inicio de cada
 * línea, dejando solo el texto. Así el archivo TXT queda limpio sin "### Nota
 * del lector", "### Prólogo", etc.
 */
function stripMarkdownHeaders(text: string): string {
  return text
    .split("\n")
    .map((line) => line.replace(/^###\s*/, ""))
    .join("\n");
}

/**
 * Genera el contenido de la novela en texto plano (TXT),
 * con SOLO el cuerpo literario de cada entrega publicada.
 *
 * No incluye encabezados de entrega ("Entrega 2 · Capítulo 1..."),
 * ni títulos de capítulo, ni "NOTA DEL AUTOR", ni epígrafes,
 * ni comentarios ni metadatos de publicación.
 */
export function exportNovelToTxt(
  chapters: Chapter[],
  settings: SiteSettings,
): string {
  const ordered = [...chapters]
    .filter((c) => c.status === "publicada")
    .sort((a, b) => a.entrega_num - b.entrega_num);

  const siteTitle = settings.site_title || "La libreta de Baudilio";
  const author = settings.author_name || "Moris Polanco";

  const lines: string[] = [];

  // Encabezado mínimo del archivo
  lines.push(siteTitle);
  lines.push(`Novela por entregas de ${author}`);
  lines.push("");
  lines.push("=".repeat(40));
  lines.push("");

  // Solo el cuerpo literario de cada entrega publicada
  for (const ch of ordered) {
    const body = stripMarkdownHeaders(ch.body || "").trim();
    if (!body) continue;
    lines.push(body);
    lines.push("");
    lines.push("-".repeat(40));
    lines.push("");
  }

  lines.push("=".repeat(40));
  lines.push("Fin de la novela");
  lines.push(`Todos los derechos reservados a ${author}.`);

  return lines.join("\n");
}

/**
 * Descarga el contenido como archivo .txt en el navegador.
 */
export function downloadTxt(content: string, fileName: string): void {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
