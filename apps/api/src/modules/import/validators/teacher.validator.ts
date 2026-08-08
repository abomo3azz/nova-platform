import type { ImportRow } from "../engine/import.types.js";
import type {
  Validator,
  ValidationError,
} from "../engine/validator.js";

export const validateTeachers: Validator<ImportRow> =
(rows) => {

  const errors: ValidationError[] = [];

  const ids = new Set<string>();

  rows.forEach((row, index) => {

    const rowNumber = index + 2;

    const id = String(
      row.teacherCode ?? ""
    ).trim();

    if (!id) {

      errors.push({
        row: rowNumber,
        field: "teacherCode",
        message: "Teacher Code is required.",
      });

    } else if (ids.has(id)) {

      errors.push({
        row: rowNumber,
        field: "teacherCode",
        message: "Duplicate Teacher Code.",
      });

    } else {

      ids.add(id);

    }

    const name = String(
      row.fullName ?? ""
    ).trim();

    if (!name) {

      errors.push({
        row: rowNumber,
        field: "fullName",
        message: "Teacher Name is required.",
      });

    }

  });

  return errors;

};