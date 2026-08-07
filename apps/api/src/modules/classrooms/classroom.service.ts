import { classroomRepository } from "./classroom.repository.js";

import type {
  CreateClassroomDto,
  UpdateClassroomDto,
} from "./classroom.types.js";

export const classroomService = {
  async getAll(
    organizationId: string,
    academicYearId?: string,
    gradeId?: string,
  ) {
    return classroomRepository.getAll(
      organizationId,
      academicYearId,
      gradeId,
    );
  },

  async create(
    organizationId: string,
    data: CreateClassroomDto,
  ) {
    return classroomRepository.create({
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

      grade: {
        connect: {
          id: data.gradeId,
        },
      },
    });
  },

  async update(
    id: string,
    organizationId: string,
    data: UpdateClassroomDto,
  ) {
    return classroomRepository.update(
      id,
      organizationId,
      {
        ...(data.name && {
          name: data.name,
        }),

        ...(data.order !== undefined && {
          order: data.order,
        }),

        ...(data.academicYearId && {
          academicYear: {
            connect: {
              id: data.academicYearId,
            },
          },
        }),

        ...(data.gradeId && {
          grade: {
            connect: {
              id: data.gradeId,
            },
          },
        }),
      },
    );
  },

  async delete(
    id: string,
    organizationId: string,
  ) {
    return classroomRepository.delete(
      id,
      organizationId,
    );
  },
};