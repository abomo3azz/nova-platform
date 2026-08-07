import { Prisma } from "@prisma/client";

import { academicYearRepository } from "./academic-year.repository.js";

export const academicYearService = {
  async getAll(organizationId: string) {
    return academicYearRepository.findAll(
      organizationId
    );
  },

  async getById(
    id: string,
    organizationId: string
  ) {
    return academicYearRepository.findById(
      id,
      organizationId
    );
  },

  async create(
    organizationId: string,
    data: {
      name: string;
      startDate: Date;
      endDate: Date;
      isCurrent?: boolean;
    }
  ) {
    if (data.isCurrent) {
      await academicYearRepository.clearCurrent(
        organizationId
      );
    }

    return academicYearRepository.create({
      name: data.name,
      startDate: data.startDate,
      endDate: data.endDate,
      isCurrent: data.isCurrent ?? false,

      organization: {
        connect: {
          id: organizationId,
        },
      },
    });
  },

  async update(
    id: string,
    organizationId: string,
    data: Prisma.AcademicYearUpdateInput
  ) {
    if (data.isCurrent === true) {
      await academicYearRepository.clearCurrent(
        organizationId
      );
    }

    return academicYearRepository.update(
      id,
      organizationId,
      data
    );
  },

  async delete(
    id: string,
    organizationId: string
  ) {
    return academicYearRepository.delete(
      id,
      organizationId
    );
  },
};