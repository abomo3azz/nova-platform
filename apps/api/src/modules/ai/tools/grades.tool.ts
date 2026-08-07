import { gradeService } from "../../grades/grade.service.js";
import type {
  AITool,
} from "./tool.types.js";
const ORGANIZATION_ID =
  process.env.DEFAULT_ORGANIZATION_ID!;

export const gradesTool: AITool = {
  name: "grades_list",

  description:
    "Returns all grades.",

  parameters: {
    type: "object",

    properties: {},

    required: [],
  },

  async execute(
  _args?: any,
) {
    const grades =
      await gradeService.getAll(
        ORGANIZATION_ID,
      );

    return {
  success: true,

  data: grades.map(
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