import { z } from "zod";

export const createStudentSchema = z.object({
  academicYearId: z.string().uuid(),

  gradeId: z.string().uuid(),

  classroomId: z.string().uuid(),

  studentCode: z
    .string()
    .trim()
    .min(1)
    .max(50),

  fullName: z
    .string()
    .trim()
    .min(2)
    .max(200),

  gender: z.string().optional(),

  dateOfBirth: z
    .coerce
    .date()
    .optional(),

  fatherName: z.string().optional(),

  motherName: z.string().optional(),

  parentName: z.string().optional(),

  fatherPhone: z.string().optional(),

  email: z
    .email()
    .optional(),

  address: z.string().optional(),
});

export const updateStudentSchema =
  createStudentSchema.partial();