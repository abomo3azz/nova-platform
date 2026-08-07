import { useQuery } from "@tanstack/react-query";
import { getOrganizations } from "../api/organizations.api";

export function useOrganizations(search = "") {
  return useQuery({
    queryKey: ["organizations", search],
    queryFn: () => getOrganizations(search),
  });
}