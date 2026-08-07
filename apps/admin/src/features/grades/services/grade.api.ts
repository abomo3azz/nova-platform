import { api } from "../../../lib/api";

import type {
  AcademicYear,
  CreateGradeInput,
  Grade,
} from "../types/grade";

export async function getGrades(): Promise<Grade[]> {
  const response = await api.get("/grades");

  return response.data.data;
}

export async function createGrade(
  data: CreateGradeInput,
): Promise<Grade> {
  const response = await api.post(
    "/grades",
    data,
  );

  return response.data.data;
}

export async function getAcademicYears(): Promise<
  AcademicYear[]
> {
  const response = await api.get(
    "/academic-years",
  );

  return response.data.data;
}

