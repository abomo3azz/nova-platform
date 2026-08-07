import { z } from "zod";

export const createAcademicYearSchema = z.object({
  name: z.string().min(2).max(100),

  startDate: z.coerce.date(),

  endDate: z.coerce.date(),

  isCurrent: z.boolean().optional(),
});

export const updateAcademicYearSchema =
  createAcademicYearSchema.partial();