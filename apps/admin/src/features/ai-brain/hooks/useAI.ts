import { useMutation } from "@tanstack/react-query";

import { sendAIMessage } from "../api/ai.api";

export function useAI() {
  return useMutation({
    mutationFn: sendAIMessage,
  });
}