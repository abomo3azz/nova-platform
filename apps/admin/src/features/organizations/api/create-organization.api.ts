import { api } from "../../../api/api";

export async function createOrganization(data: any) {
  const response = await api.post("/organizations", data);
  return response.data.data;
}