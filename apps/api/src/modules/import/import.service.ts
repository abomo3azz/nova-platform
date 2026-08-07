import { analyzeImport } from "./engine/import.engine.js";
import type { ImportPlugin } from "./engine/import-plugin.js";

export const importService = {
  preview(
    filePath: string,
    plugin: ImportPlugin,
  ) {
    const result =
      analyzeImport(filePath);

    const errors =
      plugin.validate(
        result.mappedRows,
      );

    return {
      ...result,
      errors,
    };
  },
};