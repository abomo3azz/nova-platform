import { Prisma } from "@prisma/client";

import { prisma } from "../../lib/prisma.js";

export const academicYearRepository = {
  findAll(organizationId: string) {
    return prisma.academicYear.findMany({
      where: {
        organizationId,
      },
      orderBy: {
        startDate: "desc",
      },
    });
  },

  findById(id: string, organizationId: string) {
    return prisma.academicYear.findFirst({
      where: {
        id,
        organizationId,
      },
    });
  },

  create(data: Prisma.AcademicYearCreateInput) {
    return prisma.academicYear.create({
      data,
    });
  },

  update(
    id: string,
    organizationId: string,
    data: Prisma.AcademicYearUpdateInput
  ) {
    return prisma.academicYear.updateMany({
      where: {
        id,
        organizationId,
      },
      data,
    });
  },

  delete(id: string, organizationId: string) {
    return prisma.academicYear.deleteMany({
      where: {
        id,
        organizationId,
      },
    });
  },

  clearCurrent(organizationId: string) {
    return prisma.academicYear.updateMany({
      where: {
        organizationId,
        isCurrent: true,
      },
      data: {
        isCurrent: false,
      },
    });
  },
};