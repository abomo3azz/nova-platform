import { useQuery } from "@tanstack/react-query";

import { getGrades } from "../services/grade.api";
import type { Grade } from "../types/grade";

export function useGrades() {
  return useQuery<Grade[]>({
    queryKey: ["grades"],
    queryFn: getGrades,
  });
}