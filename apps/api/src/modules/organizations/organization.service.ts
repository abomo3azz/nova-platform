import bcrypt from "bcrypt";
import { Prisma } from "@prisma/client";

import { prisma } from "../../lib/prisma.js";

import { organizationRepository } from "./organization.repository.js";




export const organizationService = {
  async getAll(search?: string) {
    return organizationRepository.findAll(search);
  },

  async getById(id: string) {
    return organizationRepository.findById(id);
  },

async create(data: Prisma.OrganizationCreateInput) {
  return prisma.$transaction(async (tx) => {

    const organization = await tx.organization.create({
      data,
    });

    const email = `owner@${organization.slug}.com`.toLowerCase();

    const temporaryPassword = "Temp123456";

    const hashedPassword = await bcrypt.hash(
      temporaryPassword,
      10
    );

    const owner = await tx.user.create({
      data: {
        organizationId: organization.id,
        name: "Owner",
        email,
        password: hashedPassword,
        role: "OWNER",
        status: "ACTIVE",
      },
    });

    return {
      organization,
      owner: {
        id: owner.id,
        name: owner.name,
        email: owner.email,
        temporaryPassword,
      },
    };
  });
},

  async update(
    id: string,
    data: Prisma.OrganizationUpdateInput
  ) {
    return organizationRepository.update(id, data);
  },

  async delete(id: string) {
    return organizationRepository.delete(id);
  },
};