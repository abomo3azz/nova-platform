import { readExcel } from "./excel.reader.js";
import { mapHeaders } from "./header-mapper.js";
import { mapRows } from "./row.mapper.js";

export function analyzeImport(
  filePath: string,
) {
  const preview = readExcel(filePath);

  const mapping = mapHeaders(
    preview.headers,
  );

  const mappedRows = mapRows(
    preview.rows,
    mapping,
  );

  return {
    ...preview,
    mapping,
    mappedRows,
  };
}