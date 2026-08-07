import { z } from "zod";

export const createClassroomSchema = z.object({
  academicYearId: z.string().uuid(),

  gradeId: z.string().uuid(),

  name: z
    .string()
    .trim()
    .min(1)
    .max(100),

  order: z.number().int().min(1),
});

export const updateClassroomSchema =
  createClassroomSchema.partial();