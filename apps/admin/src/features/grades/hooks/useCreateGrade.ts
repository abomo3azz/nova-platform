import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "sonner";

import { createGrade } from "../services/grade.api";

export function useCreateGrade() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createGrade,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["grades"],
      });

      toast.success("Grade created successfully");
    },

    onError: () => {
      toast.error("Failed to create grade");
    },
  });
}