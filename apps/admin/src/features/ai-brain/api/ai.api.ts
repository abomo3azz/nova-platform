import { api } from "../../../api/api";

export interface AIResponse {
  message: string;

 command:
  | "none"
  | "navigate"
  | "create_student"
  | "open_student_dialog";

  payload?: any;
}

export async function sendAIMessage(
  message: string,
): Promise<AIResponse> {
  const response =
    await api.post("/ai/chat", {
      message,
    });

  return response.data;
}