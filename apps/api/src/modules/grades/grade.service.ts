import { gradeRepository } from "./grade.repository.js";

export const gradeService = {
  async getAll(
    organizationId: string
  ) {
    return gradeRepository.findAll(
      organizationId
    );
  },

  async create(
    organizationId: string,
    data: {
      academicYearId: string;
      name: string;
      order: number;
    }
  ) {
    return gradeRepository.create({
      name: data.name,

      order: data.order,

      organization: {
        connect: {
          id: organizationId,
        },
      },

      academicYear: {
        connect: {
          id: data.academicYearId,
        },
      },
    });
  },

  async update(
  id: string,
  organizationId: string,
  data: {
    academicYearId: string;
    name: string;
    order: number;
  },
) {
  return gradeRepository.update(
    id,
    organizationId,
    {
      name: data.name,

      order: data.order,

      academicYear: {
        connect: {
          id: data.academicYearId,
        },
      },
    },
  );
},

async delete(
  id: string,
  organizationId: string,
) {
  return gradeRepository.delete(
    id,
    organizationId,
  );
}
};