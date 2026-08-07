import { z } from "zod";

export const createGradeSchema = z.object({
  academicYearId: z.string().uuid(),

  name: z.string().min(1).max(100),

  order: z.number().int().min(1),
});

export const updateGradeSchema =
  createGradeSchema.partial();