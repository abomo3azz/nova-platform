import { studentService } from "../../students/student.service.js";
import type {
  AITool,
} from "./tool.types.js";
const ORGANIZATION_ID =
  process.env.DEFAULT_ORGANIZATION_ID!;

export const studentsTool: AITool = {
  name: "students_list",

  description:
    "Returns all students in the school.",

  parameters: {
    type: "object",

    properties: {},

    required: [],
  },

  async execute(
  _args?: any,
) {
    const students =
      await studentService.getAll(
        ORGANIZATION_ID,
      );

    return {
  success: true,

  data: students.map(
    (student: any) => ({
      id: student.id,

      fullName:
        student.fullName,

      grade:
        student.grade?.name,

      classroom:
        student.classroom?.name,
    }),
  ),
};}}