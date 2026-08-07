import { Prisma } from "@prisma/client";

import { prisma } from "../../lib/prisma.js";

export const classroomRepository = {
  getAll(
    organizationId: string,
    academicYearId?: string,
    gradeId?: string,
  ) {
    return prisma.classroom.findMany({
      where: {
        organizationId,

        ...(academicYearId && {
          academicYearId,
        }),

        ...(gradeId && {
          gradeId,
        }),
      },

      include: {
        academicYear: true,
        grade: true,
      },

      orderBy: [
        {
          grade: {
            order: "asc",
          },
        },
        {
          order: "asc",
        },
      ],
    });
  },

  create(
    data: Prisma.ClassroomCreateInput,
  ) {
    return prisma.classroom.create({
      data,

      include: {
        academicYear: true,
        grade: true,
      },
    });
  },

  update(
    id: string,
    organizationId: string,
    data: Prisma.ClassroomUpdateInput,
  ) {
    return prisma.classroom.update({
      where: {
        id,
        organizationId,
      },

      data,

      include: {
        academicYear: true,
        grade: true,
      },
    });
  },

  delete(
    id: string,
    organizationId: string,
  ) {
    return prisma.classroom.delete({
      where: {
        id,
        organizationId,
      },
    });
  },
};