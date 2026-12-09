# La libreta de Baudilio (v20 · Corrección de compilación en db.ts + Descarga de Cómic sobre v17)

Corrige el error de compilación de TypeScript en `src/lib/db.ts` (`Cannot find name 'normalizeExternalComicUrl'`) añadiendo la importación desde `@/lib/comic-url`. Conserva íntegra la base de la v17 con el enlace de descarga del cómic al final de cada capítulo.
