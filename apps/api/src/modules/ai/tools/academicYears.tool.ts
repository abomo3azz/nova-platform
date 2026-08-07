import { academicYearService } from "../../academic-years/academic-year.service.js";
import type {
  AITool,
} from "./tool.types.js";
const ORGANIZATION_ID =
  process.env.DEFAULT_ORGANIZATION_ID!;

export const academicYearsTool: AITool = {
  name:
    "academic_years_list",

  description:
    "Returns all academic years.",

  parameters: {
    type: "object",

    properties: {},

    required: [],
  },

  async execute(
  _args?: any,
) {
    const years =
      await academicYearService.getAll(
        ORGANIZATION_ID,
      );

    return {
  success: true,

  data: years.map(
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
};
  },
};