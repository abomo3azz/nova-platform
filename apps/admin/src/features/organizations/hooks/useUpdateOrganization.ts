import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateOrganization } from "../api/update-organization.api";

export function useUpdateOrganization() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateOrganization,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["organizations"],
      });
    },
  });
}