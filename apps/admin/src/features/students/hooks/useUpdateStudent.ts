import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { updateStudent } from "../api/student.api";

export function useUpdateStudent() {
  const queryClient =
    useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: any;
    }) =>
      updateStudent(id, data),

    onSuccess() {
      queryClient.invalidateQueries({
        queryKey: ["students"],
      });
    },
  });
}