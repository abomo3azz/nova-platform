import { Prisma } from "@prisma/client";

import { prisma } from "../../lib/prisma.js";
import { PrismaClient } from "@prisma/client";



export const organizationRepository = {
  async findAll(search?: string) {
  return prisma.organization.findMany({
    where: search
      ? {
          OR: [
            {
              nameAr: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              nameEn: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              slug: {
                contains: search,
                mode: "insensitive",
              },
            },
          ],
        }
      : undefined,

    orderBy: {
      createdAt: "desc",
    },
  });

  },

async delete(id: string) {
  return prisma.organization.delete({
    where: {
      id,
    },
  });
},

  async findById(id: string) {
    return prisma.organization.findUnique({
      where: { id },
    });
  },

  async create(data: Prisma.OrganizationCreateInput) {
    return prisma.organization.create({
      data,
    });
  },


  async update(id: string, data: Prisma.OrganizationUpdateInput) {
  return prisma.organization.update({
    where: { id },
    data,
  });
}
};

