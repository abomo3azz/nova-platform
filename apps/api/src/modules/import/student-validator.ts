import type { ImportRow } from "./engine/import.types.js";

export interface ValidationError {
  row: number;
  field: string;
  message: string;
}

import type {
  Validator,
} from "./engine/validator.js";

export const validateStudents: Validator<ImportRow> =
(rows) => {
  const errors: ValidationError[] = [];

  const ids = new Set<string>();

  rows.forEach((row, index) => {
    const rowNumber = index + 2;

    // Student Code
    const studentCode = String(
      row.studentCode ?? "",
    ).trim();

    if (!studentCode) {
      errors.push({
        row: rowNumber,
        field: "studentCode",
        message: "Student Code is required.",
      });
    } else if (ids.has(studentCode)) {
      errors.push({
        row: rowNumber,
        field: "studentCode",
        message: "Duplicate Student Code.",
      });
    } else {
      ids.add(studentCode);
    }

    // Full Name
    const fullName = String(
      row.fullName ?? "",
    ).trim();

    if (!fullName) {
      errors.push({
        row: rowNumber,
        field: "fullName",
        message: "Student Name is required.",
      });
    }

    // Email
    const email = String(
      row.email ?? "",
    ).trim();

    if (
      email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      errors.push({
        row: rowNumber,
        field: "email",
        message: "Invalid email.",
      });
    }

    // Phone
    const fatherPhone = String(
      row.fatherPhone ?? "",
    ).trim();

    if (
      fatherPhone &&
      !/^[0-9+\-\s]{7,20}$/.test(fatherPhone)
    ) {
      errors.push({
        row: rowNumber,
        field: "fatherPhone",
        message: "Invalid phone.",
      });
    }
  });

return errors;
};