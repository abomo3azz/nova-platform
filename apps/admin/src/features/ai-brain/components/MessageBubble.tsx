import type { AIMessage } from "../types/ai";

export function MessageBubble({
  message,
}: {
  message: AIMessage;
}) {
  const isUser =
    message.role === "user";

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isUser
          ? "flex-end"
          : "flex-start",
      }}
    >
      <div
        style={{
          maxWidth: "80%",

          background: isUser
            ? "#2563eb"
            : "#ffffff",

          color: isUser
            ? "#fff"
            : "#111827",

          borderRadius: 18,

          padding: "14px 18px",

          border: isUser
            ? undefined
            : "1px solid #e5e7eb",
        }}
      >
        {message.content}
      </div>
    </div>
  );
}