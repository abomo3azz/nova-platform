import { useQuery } from "@tanstack/react-query";

import { getAcademicYears } from "../api/academic-year.api";

export function useAcademicYears() {
  return useQuery({
    queryKey: ["academic-years"],
    queryFn: getAcademicYears,
  });
}