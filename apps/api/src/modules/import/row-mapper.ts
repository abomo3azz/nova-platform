import type { ImportRow } from "./engine/import.types.js";

export function mapRows(
  rows: ImportRow[],
  mapping: Record<string, string>,
) {
  return rows.map((row) => {
    const result: Record<string, unknown> = {};

    for (const [excelColumn, novaField] of Object.entries(
      mapping,
    )) {
      result[novaField] = row[excelColumn];
    }

    return result;
  });
}