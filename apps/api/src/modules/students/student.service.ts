import { studentRepository } from "./student.repository.js";

import type {
  CreateStudentDto,
  UpdateStudentDto,
} from "./student.types.js";

export const studentService = {
  async getAll(
    organizationId: string,
    search?: string,
  ) {
    return studentRepository.getAll(
      organizationId,
      search,
    );
  },

  async create(
    organizationId: string,
    data: CreateStudentDto,
  ) {
    return studentRepository.create({
      studentCode: data.studentCode,

      fullName: data.fullName,

      gender: data.gender,

      dateOfBirth: data.dateOfBirth,

      fatherName: data.fatherName,

      motherName: data.motherName,

      parentName: data.parentName,

      fatherPhone: data.fatherPhone,

      email: data.email,

      address: data.address,

      status: "ACTIVE",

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

      classroom: {
        connect: {
          id: data.classroomId,
        },
      },
    });
  },

  async update(
    id: string,
    organizationId: string,
    data: UpdateStudentDto,
  ) {
    return studentRepository.update(
      id,
      organizationId,
      {
        ...(data.studentCode && {
          studentCode: data.studentCode,
        }),

        ...(data.fullName && {
          fullName: data.fullName,
        }),

        ...(data.gender && {
          gender: data.gender,
        }),

        ...(data.dateOfBirth && {
          dateOfBirth: data.dateOfBirth,
        }),

        ...(data.fatherName && {
          fatherName: data.fatherName,
        }),

        ...(data.motherName && {
          motherName: data.motherName,
        }),

        ...(data.parentName && {
          parentName: data.parentName,
        }),

        ...(data.fatherPhone && {
          fatherPhone: data.fatherPhone,
        }),

        ...(data.email && {
          email: data.email,
        }),

        ...(data.address && {
          address: data.address,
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

        ...(data.classroomId && {
          classroom: {
            connect: {
              id: data.classroomId,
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
    return studentRepository.delete(
      id,
      organizationId,
    );
  },
};