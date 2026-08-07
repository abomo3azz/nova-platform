import { openai } from "./openai/openai.service.js";

import { SYSTEM_PROMPT } from "./prompts/system.prompt.js";

import { openAITools } from "./tools/tool.schemas.js";

import { executeTool } from "./tools/tool.executor.js";

import type { AIResponse } from "./ai.types.js";

export const aiService = {
  async chat(
    message: string,
  ): Promise<AIResponse> {
    let response =
      await openai.responses.create({
        model: "gpt-5.5",

        instructions: SYSTEM_PROMPT,

        input: message,

        tools: openAITools,
      });

    // نسمح بأكثر من جولة أدوات لو احتاجها الموديل
    for (let round = 0; round < 6; round++) {
      const toolCalls =
        response.output.filter(
          (item) =>
            item.type ===
            "function_call",
        );

      if (toolCalls.length === 0) {
        const text =
          response.output_text.trim();

        if (!text) {
          return {
            message:
              "I couldn't generate a response.",
            command: "none",
          };
        }

        try {
          const parsed =
            JSON.parse(text);

          return {
            message:
              parsed.message ??
              text,

            command:
              parsed.command ??
              "none",

            payload:
              parsed.payload,
          };
        } catch {
          return {
            message: text,
            command: "none",
          };
        }
      }

      const toolOutputs = [];

      for (const toolCall of toolCalls) {
        let args: unknown = {};

        try {
          args = JSON.parse(
            toolCall.arguments ||
              "{}",
          );
        } catch {
          args = {};
        }

        const result =
          await executeTool(
            toolCall.name,
            args,
          );

        toolOutputs.push({
          type:
            "function_call_output" as const,

          call_id:
            toolCall.call_id,

          output:
            JSON.stringify(result),
        });
      }

      response =
        await openai.responses.create({
          model: "gpt-5.5",

          instructions:
            SYSTEM_PROMPT,

          previous_response_id:
            response.id,

          input: toolOutputs,

          tools: openAITools,
        });
    }

    return {
      message:
        "NOVA reached the maximum number of tool steps for this request.",
      command: "none",
    };
  },
};