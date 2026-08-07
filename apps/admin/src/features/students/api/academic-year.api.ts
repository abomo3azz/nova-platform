import { api } from "../../../api/api";

export async function getAcademicYears() {
  const response = await api.get("/academic-years");

  return response.data.data;
}