import { api } from "@/api/api";
export async function getOrganizations(search = "") {
  const response = await api.get("/organizations", {
    params: {
      search,
    },
  });

  return response.data.data;
}