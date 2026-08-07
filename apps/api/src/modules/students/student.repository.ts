import { Prisma } from "@prisma/client";

import { prisma } from "../../lib/prisma.js";

export const studentRepository = {
  getAll(organizationId: string, search?: string) {
    return prisma.student.findMany({
      where: {
        organizationId,

        ...(search
          ? {
              OR: [
                {
                  fullName: {
                    contains: search,
                    mode: "insensitive",
                  },
                },

                {
                  studentCode: {
                    contains: search,
                    mode: "insensitive",
                  },
                },
              ],
            }
          : {}),
      },

      include: {
        academicYear: true,

        grade: true,

        classroom: true,
      },

      orderBy: {
        fullName: "asc",
      },
    });
  },

  create(
    data: Prisma.StudentCreateInput,
  ) {
    return prisma.student.create({
      data,

      include: {
        academicYear: true,

        grade: true,

        classroom: true,
      },
    });
  },

  update(
    id: string,
    organizationId: string,
    data: Prisma.StudentUpdateInput,
  ) {
    return prisma.student.update({
      where: {
        id,
        organizationId,
      },

      data,

      include: {
        academicYear: true,

        grade: true,

        classroom: true,
      },
    });
  },

  delete(
    id: string,
    organizationId: string,
  ) {
    return prisma.student.delete({
      where: {
        id,
        organizationId,
      },
    });
  },
};