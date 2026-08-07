import { validateStudents } from "../student-validator.js";
import { importStudents } from "../import.execute.js";

export const studentPlugin = {
  entity: "students",

  validate: validateStudents,

  execute: importStudents,
};