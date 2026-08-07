import { useState } from "react";
import { StudentDialog } from "../../students/components/StudentDialog";
import {
  Brain,
  CircleCheck,
  Sparkles,
} from "lucide-react";

import { ChatInput } from "../components/ChatInput";
import { ChatWindow } from "../components/ChatWindow";
import { QuickActions } from "../components/QuickActions";

import { useAI } from "../hooks/useAI";

import type { AIMessage } from "../types/ai";

function createMessage(
  role: AIMessage["role"],
  content: string,
): AIMessage {
  return {
    id:
      typeof crypto !== "undefined" &&
      "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random()}`,

    role,
    content,
    createdAt:
      new Date().toISOString(),
  };
}

export function AIBrainPage() {
  const [messages, setMessages] =
    useState<AIMessage[]>([]);
  const [
  studentDialogOpen,
  setStudentDialogOpen,
] = useState(false);


const [
  studentDraft,
  setStudentDraft,
] = useState<any>(null);


  const aiMutation = useAI();

  const hasConversation =
    messages.length > 0;

  async function handleSend(
    content: string,
  ) {
    const trimmedContent =
      content.trim();

    if (
      !trimmedContent ||
      aiMutation.isPending
    ) {
      return;
    }

    const userMessage =
      createMessage(
        "user",
        trimmedContent,
      );

    setMessages((current) => [
      ...current,
      userMessage,
    ]);

    try {
      const result =
  await aiMutation.mutateAsync(
    trimmedContent,
  );

      const assistantMessage =
  createMessage(
    "assistant",
    result.message,
  );

if (result.command === "navigate") {
  if (result.payload?.page === "students") {
    window.location.href = "/students";
  }
}

if (result.command === "open_student_dialog") {
  setStudentDraft(null);
  setStudentDialogOpen(true);
}

if (result.command === "create_student") {
  setStudentDraft(result.payload);
  setStudentDialogOpen(true);
}
  
setMessages((current) => [
  ...current,
  assistantMessage,
]);
    
    } catch (error) {
      console.error(
        "NOVA AI request failed:",
        error,
      );

      const errorMessage =
        createMessage(
          "assistant",
          [
            "Sorry, I couldn't complete your request.",
            "",
            "Please make sure the NOVA API is running and try again.",
          ].join("\n"),
        );

      setMessages((current) => [
        ...current,
        errorMessage,
      ]);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",

        background:
          "linear-gradient(180deg, #f8fbff 0%, #f7f9fc 100%)",

        overflow: "hidden",
      }}
    >
      <header
        style={{
          minHeight: 66,
          padding: "0 24px",

          display: "flex",
          alignItems: "center",
          justifyContent:
            "space-between",

          gap: 16,

          borderBottom:
            "1px solid #e7edf5",

          background:
            "rgba(255, 255, 255, 0.88)",

          backdropFilter:
            "blur(12px)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,

              borderRadius: 13,

              display: "grid",
              placeItems: "center",

              color: "#ffffff",

              background:
                "linear-gradient(135deg, #2563eb, #7c3aed)",

              boxShadow:
                "0 8px 20px rgba(37, 99, 235, 0.2)",
            }}
          >
            <Brain size={21} />


          </div>

          <div>
            <div
              style={{
                color: "#172033",
                fontSize: 16,
                fontWeight: 750,
              }}
            >
              NOVA AI Brain
            </div>

            <div
              style={{
                marginTop: 2,
                color: "#64748b",
                fontSize: 11,
              }}
            >
              School Intelligence
              Assistant
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,

            padding: "7px 11px",

            borderRadius: 999,

            background:
              aiMutation.isPending
                ? "#eff6ff"
                : "#ecfdf5",

            color:
              aiMutation.isPending
                ? "#2563eb"
                : "#15803d",

            fontSize: 12,
            fontWeight: 700,
          }}
        >
          <CircleCheck size={15} />

          {aiMutation.isPending
            ? "Thinking"
            : "Ready"}
        </div>
      </header>

      {!hasConversation ? (
        <main
          style={{
            flex: 1,

            display: "flex",
            alignItems: "center",
            justifyContent:
              "center",

            padding: "40px 18px",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 900,

              display: "grid",
              justifyItems: "center",

              gap: 28,

              textAlign: "center",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                width: 74,
                height: 74,

                borderRadius: 24,

                display: "grid",
                placeItems: "center",

                color: "#ffffff",

                background:
                  "linear-gradient(135deg, #2563eb, #7c3aed)",

                boxShadow:
                  "0 20px 45px rgba(37, 99, 235, 0.24)",
              }}
            >
              <Brain size={37} />
            </div>

            <div>
              <div
                style={{
                  display:
                    "inline-flex",

                  alignItems: "center",
                  gap: 7,

                  marginBottom: 13,

                  padding: "6px 11px",

                  borderRadius: 999,

                  background:
                    "#eef2ff",

                  color: "#4f46e5",

                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                <Sparkles size={14} />

                AI-powered school
                management
              </div>

              <h1
                style={{
                  margin: 0,

                  color: "#111827",

                  fontSize:
                    "clamp(30px, 4vw, 48px)",

                  lineHeight: 1.12,

                  letterSpacing:
                    "-1.5px",
                }}
              >
                How can NOVA help
                you today?
              </h1>

              <p
                style={{
                  maxWidth: 610,

                  margin:
                    "16px auto 0",

                  color: "#64748b",

                  fontSize: 16,
                  lineHeight: 1.7,
                }}
              >
                Manage students,
                teachers, attendance,
                fees, transportation
                and school reports
                through one intelligent
                assistant.
              </p>
            </div>

            <ChatInput
              disabled={
                aiMutation.isPending
              }
              onSend={handleSend}
            />

            <QuickActions
              onSelect={handleSend}
            />

            
          </div>
        </main>
      ) : (
        <>
          <main
            style={{
              flex: 1,
              overflowY: "auto",
              paddingInline: 14,
            }}
          >
            <ChatWindow
              messages={messages}
              isThinking={
                aiMutation.isPending
              }
            />
          </main>

          <div
            style={{
              position: "sticky",
              bottom: 0,

              padding:
                "16px 18px 18px",

              background:
                "linear-gradient(180deg, rgba(247,249,252,0) 0%, #f7f9fc 30%)",
            }}
          >
            <ChatInput
              disabled={
                aiMutation.isPending
              }
              onSend={handleSend}
            />


            
          </div>
        </>
      )}

    <StudentDialog
  open={studentDialogOpen}
  draft={studentDraft}
  onClose={() => {
    setStudentDialogOpen(false);
    setStudentDraft(null);
  }}
/>
    </div>
  );
}