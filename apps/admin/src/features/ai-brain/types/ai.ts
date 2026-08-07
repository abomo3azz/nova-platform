export type AIMessageRole =
  | "user"
  | "assistant";

export interface AIMessage {
  id: string;
  role: AIMessageRole;
  content: string;
  createdAt: string;
}

export interface QuickAction {
  id: string;
  title: string;
  description: string;
  prompt: string;
  icon:
    | "student"
    | "teacher"
    | "summary"
    | "attendance"
    | "fees"
    | "transportation";
}