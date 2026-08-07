import { classroomService } from "../../classrooms/classroom.service.js";
import type {
  AITool,
} from "./tool.types.js";
const ORGANIZATION_ID =
  process.env.DEFAULT_ORGANIZATION_ID!;

export const classroomsTool: AITool = {
  name: "classrooms_list",

  description:
    "Returns all classrooms.",

  parameters: {
    type: "object",

    properties: {},

    required: [],
  },

  async execute(
  _args?: any,
) {
    const classrooms =
      await classroomService.getAll(
        ORGANIZATION_ID,
      );

    return {
  success: true,

  data: classrooms.map(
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