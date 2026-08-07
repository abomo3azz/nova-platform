import { toolRegistry } from "./index.js";

export async function executeTool(
  toolName: string,
  args?: any,
) {
  const tool =
    toolRegistry.find(
      (t) => t.name === toolName,
    );

  if (!tool) {
    return {
      success: false,

      message: `Tool "${toolName}" not found.`,
    };
  }

  return tool.execute(args);
}