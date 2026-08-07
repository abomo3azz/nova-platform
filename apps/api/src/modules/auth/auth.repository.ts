import { prisma } from "../../lib/prisma.js";

export const authRepository = {
  findByEmail(email: string) {
    return prisma.user.findUnique({
      where: {
        email,
      },
      include: {
        organization: true,
      },
    });
  },

  findById(id: string) {
    return prisma.user.findUnique({
      where: {
        id,
      },
      include: {
        organization: true,
      },
    });
  },

  updateLastLogin(id: string) {
    return prisma.user.update({
      where: {
        id,
      },
      data: {
        lastLogin: new Date(),
      },
    });
  },
};