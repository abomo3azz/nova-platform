import { api } from "../../../api/api";

export async function getClassrooms(
  academicYearId?: string,
  gradeId?: string,
) {
  const response = await api.get("/classrooms", {
    params: {
      academicYearId,
      gradeId,
    },
  });

  return response.data.data;
}