export interface ToolResult<T = unknown> {
  success: boolean;

  data?: T;

  message?: string;
}

export interface AITool {
  name: string;

  description: string;

  parameters: {
  type: "object";
  properties: Record<string, unknown>;
  required?: string[];
};

  execute(
    args?: any,
  ): Promise<ToolResult>;
}