import {
  useState,
} from "react";

import {
  Mic,
  Paperclip,
  Send,
} from "lucide-react";

type Props = {
  disabled?: boolean;
  initialValue?: string;
  onSend: (message: string) => void;
};

export function ChatInput({
  disabled = false,
  initialValue = "",
  onSend,
}: Props) {
  const [value, setValue] =
    useState(initialValue);

  function submit() {
    const message = value.trim();

    if (!message || disabled) {
      return;
    }

    onSend(message);
    setValue("");
  }

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 850,
        paddingInline: 20,
boxSizing: "border-box",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: 8,
          padding: 10,
          border:
            "1px solid #dbe3ef",
          borderRadius:
window.innerWidth < 768
  ? 18
  : 22,
          background: "#ffffff",
          boxShadow:
            "0 14px 35px rgba(15, 23, 42, 0.09)",
        }}
      >
        <button
          type="button"
          title="Attach file"
          style={iconButtonStyle}
        >
          <Paperclip size={20} />
        </button>

        <textarea
          value={value}
          disabled={disabled}
          rows={1}
          placeholder="Ask NOVA anything about your school..."
          onChange={(event) =>
            setValue(
              event.target.value,
            )
          }
          onKeyDown={(event) => {
            if (
              event.key === "Enter" &&
              !event.shiftKey
            ) {
              event.preventDefault();
              submit();
            }
          }}
          style={{
            flex: 1,
            minHeight: 28,
            maxHeight: 130,
            padding: "10px 6px",
            border: "none",
            outline: "none",
            resize: "none",
            background:
              "transparent",
            color: "#172033",
            fontFamily: "inherit",
            fontSize: 15,
            lineHeight: 1.5,
          }}
        />

        <button
          type="button"
          title="Voice input"
          style={iconButtonStyle}
        >
          <Mic size={20} />
        </button>

        <button
          type="button"
          onClick={submit}
          disabled={
            disabled ||
            !value.trim()
          }
          title="Send"
          style={{
            width: 43,
            height: 43,
            border: "none",
            borderRadius: 14,
            display: "grid",
            placeItems: "center",
            flexShrink: 0,
            cursor:
              disabled ||
              !value.trim()
                ? "not-allowed"
                : "pointer",
            background:
              disabled ||
              !value.trim()
                ? "#cbd5e1"
                : "#2563eb",
            color: "#ffffff",
          }}
        >
          <Send size={19} />
        </button>
      </div>

      <p
        style={{
          margin: "9px 0 0",
          color: "#94a3b8",
          fontSize: 11,
          textAlign: "center",
        }}
      >
        NOVA may make mistakes. Review
        important actions before confirming.
      </p>
    </div>
  );
}

const iconButtonStyle = {
  width: 40,
  height: 40,
  border: "none",
  borderRadius: 12,
  display: "grid",
  placeItems: "center",
  flexShrink: 0,
  cursor: "pointer",
  background: "transparent",
  color: "#64748b",
} as const;