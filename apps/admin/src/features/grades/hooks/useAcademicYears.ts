import { useQuery } from "@tanstack/react-query";

import { getAcademicYears } from "../services/grade.api";

export function useAcademicYears() {
  return useQuery({
    queryKey: ["academic-years"],
    queryFn: getAcademicYears,
  });
}