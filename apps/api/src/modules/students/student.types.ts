import type { Student } from "@prisma/client";

export type StudentModel = Student;

export interface CreateStudentDto {
  academicYearId: string;

  gradeId: string;

  classroomId: string;

  studentCode: string;

  fullName: string;

  gender?: string;

  dateOfBirth?: Date;

  fatherName?: string;

  motherName?: string;

  parentName?: string;

  fatherPhone?: string;

  email?: string;

  address?: string;
}

export interface UpdateStudentDto
  extends Partial<CreateStudentDto> {}