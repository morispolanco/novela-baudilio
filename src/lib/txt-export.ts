import type { Chapter, SiteSettings } from "@/types";

/**
 * Genera el contenido de la novela en texto plano (TXT),
 * con solo las partes literarias: nota, prólogo, capítulos y epílogo.
 *
 * No incluye índice de entregas, comentarios, reacciones ni metadatos
 * de publicación: solo el cuerpo literario de cada entrega publicada.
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

  // Encabezado
  lines.push("=".repeat(60));
  lines.push(siteTitle);
  lines.push(`Novela por entregas de ${author}`);
  lines.push(`Exportado el ${new Date().toLocaleDateString("es-GT")}`);
  lines.push("=".repeat(60));
  lines.push("");
  lines.push("Partes incluidas: Nota del autor, Prólogo, Capítulos, Epílogo");
  lines.push("");
  lines.push("-".repeat(60));
  lines.push("");

  // Cada entrega
  for (const ch of ordered) {
    lines.push(`Entrega ${ch.entrega_num} · ${ch.chapter_label || ""}`);
    lines.push("");
    lines.push(ch.title);
    lines.push("-".repeat(40));
    lines.push("");

    if (ch.intro_note) {
      lines.push("NOTA DEL AUTOR");
      lines.push(ch.intro_note);
      lines.push("");
    }

    if (ch.epigraph) {
      lines.push(`> ${ch.epigraph}`);
      lines.push("");
    }

    if (ch.body) {
      lines.push(ch.body.trim());
      lines.push("");
    }

    lines.push("-".repeat(60));
    lines.push("");
  }

  // Colofón
  lines.push("=".repeat(60));
  lines.push("Fin de la novela");
  lines.push(`Todos los derechos reservados a ${author}.`);
  lines.push("=".repeat(60));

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
