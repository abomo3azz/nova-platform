import type { Classroom } from "@prisma/client";

export type ClassroomModel = Classroom;

export interface CreateClassroomDto {
  academicYearId: string;

  gradeId: string;

  name: string;

  order: number;
}

export interface UpdateClassroomDto
  extends Partial<CreateClassroomDto> {}