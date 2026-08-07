import {
  Brain,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";

import { MessageBubble } from "./MessageBubble";

import type {
  AIMessage,
} from "../types/ai";

type Props = {
  messages: AIMessage[];
  isThinking: boolean;
};

export function ChatWindow({
  messages,
  isThinking,
}: Props) {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: 850,
        paddingInline: 20,
boxSizing: "border-box",
        margin: "0 auto",
        display: "grid",
        gap: 28,
        padding:
          "30px 10px 40px",
      }}
    >
      {messages.map((message) => (
        <MessageBubble
          key={message.id}
          message={message}
        />
      ))}

      {isThinking && (
        <div
          style={{
            display: "flex",
            gap: 14,
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 12,
              display: "grid",
              placeItems: "center",
              color: "#ffffff",
              background:
                "linear-gradient(135deg, #2563eb, #7c3aed)",
            }}
          >
            <Brain size={19} />
          </div>

          <div
            style={{
              display: "grid",
              gap: 9,
              paddingTop: 5,
              color: "#64748b",
              fontSize: 13,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <LoaderCircle
                size={15}
                style={{
                  animation:
                    "nova-spin 1s linear infinite",
                }}
              />

              Thinking...
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                color: "#2563eb",
              }}
            >
              <CheckCircle2 size={15} />
              NOVA School tools ready
            </div>
          </div>
        </div>
      )}

      <style>
        {`
          @keyframes nova-spin {
            from {
              transform: rotate(0deg);
            }

            to {
              transform: rotate(360deg);
            }
          }
        `}
      </style>
    </div>
  );
}