import { useQuery } from "@tanstack/react-query";
import { getTeachers } from "../api/teachers";

export function useTeachers() {
  return useQuery({
    queryKey: ["teachers"],
    queryFn: getTeachers,
  });
}