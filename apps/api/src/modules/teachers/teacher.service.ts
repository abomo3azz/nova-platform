import { prisma } from "../../lib/prisma.js";




export const teacherService = {
  async getAll() {
    return prisma.teacher.findMany({
      orderBy: {
        fullName: "asc",
      },
    });
  },

  async create(data: any) {
    return prisma.teacher.create({
      data,
    });
  },

  async update(
    id: string,
    data: any,
  ) {
    return prisma.teacher.update({
      where: { id },
      data,
    });
  },

  async delete(id: string) {
    return prisma.teacher.delete({
      where: { id },
    });
  },
};