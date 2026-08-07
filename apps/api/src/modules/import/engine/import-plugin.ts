import type { ImportRow } from "./import.types.js";
import type { ValidationError } from "./validator.js";
import type { ImportResult } from "./importer.js";

export interface ImportPlugin {
  entity: string;

  validate(
    rows: ImportRow[],
  ): ValidationError[];

  execute(
    rows: ImportRow[],
    organizationId: string,
  ): Promise<ImportResult>;
}