import { Prisma } from "@prisma/client";

import { prisma } from "../../lib/prisma.js";

export const gradeRepository = {
  findAll(organizationId: string) {
    return prisma.grade.findMany({
      where: {
        organizationId,
      },
      include: {
        academicYear: true,
      },
      orderBy: [
        {
          order: "asc",
        },
        {
          name: "asc",
        },
      ],
    });
  },

  create(data: Prisma.GradeCreateInput) {
    return prisma.grade.create({
      data,
      include: {
        academicYear: true,
      },
    });
  },

  update(
  id: string,
  organizationId: string,
  data: Prisma.GradeUpdateInput,
) {
  return prisma.grade.update({
    where: {
      id,
      organizationId,
    },

    data,

    include: {
      academicYear: true,
    },
  });
},

delete(
  id: string,
  organizationId: string,
) {
  return prisma.grade.delete({
    where: {
      id,
      organizationId,
    },
  });
}

};