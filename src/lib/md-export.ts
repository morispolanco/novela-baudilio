import type { Chapter, SiteSettings } from "@/types";

/**
 * Genera el contenido completo de la novela en formato Markdown,
 * listo para guardar como archivo .md y descargar.
 *
 * Incluye todas las entregas pasadas como argumento (normalmente las
 * publicadas), con su metadato, epígrafe, cuerpo literario, cita y pregunta.
 */
export function exportNovelToMarkdown(
  chapters: Chapter[],
  settings: SiteSettings,
): string {
  const ordered = [...chapters].sort((a, b) => a.entrega_num - b.entrega_num);
  const siteTitle = settings.site_title || "La libreta de Baudilio";
  const author = settings.author_name || "Moris Polanco";

  const lines: string[] = [];

  // Portada del documento
  lines.push(`# ${siteTitle}`);
  lines.push("");
  lines.push(`*Novela por entregas de ${author}*`);
  lines.push("");
  lines.push(`Generado el ${new Date().toLocaleDateString("es-GT")}`);
  lines.push("");
  lines.push("---");
  lines.push("");

  // Índice de entregas
  lines.push("## Índice de entregas");
  lines.push("");
  for (const ch of ordered) {
    const badge = ch.status === "publicada" ? "[Publicada]" : "[Pronto]";
    lines.push(
      `- ${badge} [Entrega ${ch.entrega_num}: ${ch.title}](#entrega-${ch.entrega_num})`,
    );
  }
  lines.push("");
  lines.push("---");
  lines.push("");

  // Cada entrega
  for (const ch of ordered) {
    const anchor = `entrega-${ch.entrega_num}`;
    lines.push(`## Entrega ${ch.entrega_num} · ${ch.chapter_label || ""}`);
    lines.push("");
    lines.push(`### ${ch.title}`);
    lines.push("");

    if (ch.subtitle) {
      lines.push(`*${ch.subtitle}*`);
      lines.push("");
    }

    // Metadatos
    lines.push(`- Libro ${ch.book_num} · ${ch.book_title}`);
    lines.push(`- Estado: ${ch.status === "publicada" ? "Publicada" : "Próximamente"}`);
    if (ch.publish_date) lines.push(`- Publicada: ${ch.publish_date}`);
    lines.push(`- Lectura aproximada: ${ch.reading_minutes} min`);
    lines.push("");

    if (ch.epigraph) {
      lines.push(`> ${ch.epigraph}`);
      lines.push("");
    }

    // Cuerpo literario (ya trae formato markdown: ###, ---, párrafos)
    const body = (ch.body || "").trim();
    if (body) {
      lines.push(body);
      lines.push("");
    }

    if (ch.quote) {
      lines.push(`> “${ch.quote}”`);
      lines.push("");
    }

    if (ch.question) {
      lines.push(`**Pregunta:** ${ch.question}`);
      lines.push("");
    }

    lines.push("---");
    lines.push("");
  }

  // Colofón
  lines.push("## Acerca de esta edición");
  lines.push("");
  lines.push(
    `Exportado automáticamente desde ${siteTitle}. Todos los derechos reservados a ${author}.`,
  );
  lines.push("");
  lines.push(
    `Última entrega incluida: ${ordered.length} entrega${
      ordered.length > 1 ? "s" : ""
    }.`,
  );

  return lines.join("\n");
}

/**
 * Descarga el contenido como archivo .md en el navegador.
 */
export function downloadMarkdown(
  content: string,
  fileName: string,
): void {
  const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
