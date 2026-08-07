import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { deleteOrganization } from "../api/delete-organization.api";

export function useDeleteOrganization() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteOrganization,

    onSuccess: async () => {
      toast.success("Organization deleted");

      await queryClient.invalidateQueries({
        queryKey: ["organizations"],
      });
    },
  });
}