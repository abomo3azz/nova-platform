import type {
  HeaderMapping,
  ImportRow,
} from "./import.types.js";

export function mapRows(
  rows: ImportRow[],
  mapping: HeaderMapping,
) {
  return rows.map((row) => {
    const mapped: ImportRow = {};

    for (const excelColumn in mapping) {
      const novaField =
        mapping[excelColumn];

      if (!novaField) continue;

      mapped[novaField] =
        row[excelColumn];
    }

    return mapped;
  });
}