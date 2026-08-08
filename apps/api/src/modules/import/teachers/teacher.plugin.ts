import { validateTeachers } from "../validators/teacher.validator.js";
import { importTeachers } from "../teacher.importer.js";

export const teacherPlugin = {
  entity: "teachers",

  validate: validateTeachers,

  execute: importTeachers,
};