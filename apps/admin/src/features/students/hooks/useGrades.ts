import { useQuery } from "@tanstack/react-query";

import { getGrades } from "../api/grade.api";

export function useGrades(
  academicYearId?: string,
) {
  return useQuery({
    queryKey: [
      "grades",
      academicYearId,
    ],

    queryFn: () =>
      getGrades(academicYearId),

    enabled: !!academicYearId,
  });
}