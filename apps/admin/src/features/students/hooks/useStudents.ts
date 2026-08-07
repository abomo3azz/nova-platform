import { useQuery } from "@tanstack/react-query";

import { getStudents } from "../api/student.api";

export function useStudents(search?: string) {
  return useQuery({
    queryKey: ["students", search],
    queryFn: () => getStudents(search),
  });
}