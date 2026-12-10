# La libreta de Baudilio (v22 · Corrección de Guardado de Entregas en PostgreSQL)

Corrige el desajuste de columnas en la consulta SQL `INSERT INTO chapters` de `src/lib/db.ts` (`upsertChapter`), que impedía guardar cambios en las entregas tras añadir los campos `comic_url` y `comic_label`, y flexibiliza la validación del campo de URL externa en `/admin`.
