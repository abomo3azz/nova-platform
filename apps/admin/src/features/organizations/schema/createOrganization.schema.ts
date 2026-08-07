import { z } from "zod";

export const CreateOrganizationSchema = z.object({
  nameAr: z.string().min(2, "Arabic name is required"),

  nameEn: z.string().min(2, "English name is required"),

  slug: z.string().min(2, "Slug is required"),

  type: z.enum(["SCHOOL", "COMPANY"]),

  primaryColor: z.string(),

  secondaryColor: z.string(),
});

export type CreateOrganizationInput =
  z.infer<typeof CreateOrganizationSchema>;