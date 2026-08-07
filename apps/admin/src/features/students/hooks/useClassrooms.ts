import { useQuery } from "@tanstack/react-query";

import { getClassrooms } from "../api/classroom.api";

export function useClassrooms(
  academicYearId?: string,
  gradeId?: string,
) {
  return useQuery({
    queryKey: [
      "classrooms",
      academicYearId,
      gradeId,
    ],

    queryFn: () =>
      getClassrooms(
        academicYearId,
        gradeId,
      ),

    enabled:
      !!academicYearId &&
      !!gradeId,
  });
}