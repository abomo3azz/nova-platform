import type { ImportRow } from "./engine/import.types.js";
import type { Importer } from "./engine/importer.js";

export const importTeachers: Importer<ImportRow> =
async () => {

  return {

    imported: 0,

    skipped: 0,

  };

};