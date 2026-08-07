import { readExcel } from "./excel.reader.js";
import { mapHeaders } from "./header-mapper.js";
import { mapRows } from "./row-mapper.js";
import { validateStudents } from "./student-validator.js";

export const importService = {
  preview(filePath: string) {
    const preview = readExcel(filePath);

    const mapping = mapHeaders(
      preview.headers,
    );

    const mappedRows =
      mapRows(
        preview.rows,
        mapping,
      );

    const errors =
      validateStudents(
        mappedRows,
      );

    return {
      ...preview,

      mapping,

      mappedRows,

      errors,
    };
  },
};