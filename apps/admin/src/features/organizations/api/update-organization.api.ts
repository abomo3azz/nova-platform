import { api } from "../../../api/api";

export type UpdateOrganizationPayload = {
  nameAr: string;
  nameEn: string;
  slug: string;
  type: "SCHOOL" | "COMPANY";
  primaryColor: string;
  secondaryColor: string;
};

type UpdateOrganizationRequest = {
  id: string;
  data: UpdateOrganizationPayload;
};

export async function updateOrganization({
  id,
  data,
}: UpdateOrganizationRequest) {
  const response = await api.put(`/organizations/${id}`, data);

  return response.data.data;
}