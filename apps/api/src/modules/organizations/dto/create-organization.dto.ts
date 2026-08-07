import { z } from "zod";

export const CreateOrganizationDto = z.object({
  nameAr: z.string().min(2),
  nameEn: z.string().min(2),

  slug: z.string().min(2),

  type: z.enum([
    "SCHOOL",
    "UNIVERSITY",
    "HOSPITAL",
    "HOTEL",
    "MALL",
    "COMPANY",
  ]),

  primaryColor: z.string().optional(),

  secondaryColor: z.string().optional(),
});

export type CreateOrganizationDtoType =
  z.infer<typeof CreateOrganizationDto>;