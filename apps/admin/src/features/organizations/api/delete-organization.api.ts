import { api } from "../../../api/api";

export async function deleteOrganization(id: string) {
  await api.delete(`/organizations/${id}`);
}