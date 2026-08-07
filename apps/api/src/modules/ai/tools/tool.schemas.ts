import { toolRegistry } from "./index.js";

export const openAITools = toolRegistry.map((tool) => ({
  type: "function" as const,

  name: tool.name,

  description: tool.description,

  parameters: {
    ...tool.parameters,
  },

  strict: false,
}));