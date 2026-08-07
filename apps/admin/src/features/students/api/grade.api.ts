import { api } from "../../../api/api";

export async function getGrades(
  academicYearId?: string,
) {
  const response = await api.get("/grades", {
    params: {
      academicYearId,
    },
  });

  return response.data.data;
}