export type AICommand =
  | "none"
  | "navigate"
  | "create_student"
  | "open_student_dialog"
  | "fill_student_dialog";

export interface AIResponse {
  message: string;

  command: AICommand;

  payload?: any;
}