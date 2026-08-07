import XLSX from "xlsx";

import type {
  ImportPreview,
  ImportRow,
} from "./import.types.js";

export function readExcel(
  filePath: string,
): ImportPreview {
  const workbook =
    XLSX.readFile(filePath);

  const firstSheetName =
    workbook.SheetNames.at(0);

  if (!firstSheetName) {
    throw new Error(
      "Excel file contains no sheets.",
    );
  }

  const sheet = workbook.Sheets[firstSheetName]!;


  const rows =
    XLSX.utils.sheet_to_json<ImportRow>(
      sheet,
      {
        defval: "",
      },
    );

  return {
    headers:
      rows.length
        ? Object.keys(rows[0]!)
        : [],

    rows,

    totalRows: rows.length,
  };
}