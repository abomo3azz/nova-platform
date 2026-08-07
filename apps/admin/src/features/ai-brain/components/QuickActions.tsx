import {
  BarChart3,
  Banknote,
  BusFront,
  CalendarDays,
  GraduationCap,
  School,
  UserPlus,
} from "lucide-react";

import type {
  QuickAction,
} from "../types/ai";

type Props = {
  onSelect: (prompt: string) => void;
};

const actions: QuickAction[] = [
  {
    id: "add-student",
    title: "Add Student",
    description:
      "Create a new student record",
    prompt:
      "I want to add a new student.",
    icon: "student",
  },
  {
    id: "add-teacher",
    title: "Add Teacher",
    description:
      "Create a teacher profile",
    prompt:
      "I want to add a new teacher.",
    icon: "teacher",
  },
  {
    id: "school-summary",
    title: "School Summary",
    description:
      "View the latest school overview",
    prompt:
      "Give me a summary of the school.",
    icon: "summary",
  },
  {
    id: "attendance",
    title: "Today's Attendance",
    description:
      "Review absence and attendance",
    prompt:
      "Show me today's attendance report.",
    icon: "attendance",
  },
  {
    id: "fees",
    title: "Fees Report",
    description:
      "Review due and collected fees",
    prompt:
      "Show me the current fees report.",
    icon: "fees",
  },
  {
    id: "transportation",
    title: "Transportation",
    description:
      "Check buses and routes",
    prompt:
      "Show me transportation information.",
    icon: "transportation",
  },
];

function ActionIcon({
  type,
}: {
  type: QuickAction["icon"];
}) {
  const commonProps = {
    size: 21,
    strokeWidth: 1.9,
  };

  if (type === "student") {
    return <UserPlus {...commonProps} />;
  }

  if (type === "teacher") {
    return (
      <GraduationCap {...commonProps} />
    );
  }

  if (type === "summary") {
    return <School {...commonProps} />;
  }

  if (type === "attendance") {
    return (
      <CalendarDays {...commonProps} />
    );
  }

  if (type === "fees") {
    return <Banknote {...commonProps} />;
  }

  if (type === "transportation") {
    return <BusFront {...commonProps} />;
  }

  return <BarChart3 {...commonProps} />;
}

export function QuickActions({
  onSelect,
}: Props) {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: 820,
        display: "grid",
        gridTemplateColumns:
window.innerWidth < 768
  ? "1fr"
  : "repeat(auto-fit,minmax(260px,1fr))",
        gap: 12,
      }}
    >
      {actions.map((action) => (
        <button
          key={action.id}
          type="button"
          onClick={() =>
            onSelect(action.prompt)
          }
          style={{
            minHeight: 92,
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: 16,
            border:
              "1px solid #e2e8f0",
            borderRadius: 16,
            background: "#ffffff",
            color: "#172033",
            cursor: "pointer",
            textAlign: "left",
            transition:
              "transform .15s ease, border-color .15s ease, box-shadow .15s ease",
            boxShadow:
              "0 8px 24px rgba(15, 23, 42, 0.035)",
          }}
          onMouseEnter={(event) => {
            event.currentTarget.style.transform =
              "translateY(-2px)";

            event.currentTarget.style.borderColor =
              "#93c5fd";

            event.currentTarget.style.boxShadow =
              "0 12px 28px rgba(37, 99, 235, 0.1)";
          }}
          onMouseLeave={(event) => {
            event.currentTarget.style.transform =
              "translateY(0)";

            event.currentTarget.style.borderColor =
              "#e2e8f0";

            event.currentTarget.style.boxShadow =
              "0 8px 24px rgba(15, 23, 42, 0.035)";
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 13,
              display: "grid",
              placeItems: "center",
              flexShrink: 0,
              background: "#eff6ff",
              color: "#2563eb",
            }}
          >
            <ActionIcon
              type={action.icon}
            />
          </div>

          <div>
            <div
              style={{
                marginBottom: 5,
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              {action.title}
            </div>

            <div
              style={{
                color: "#64748b",
                fontSize: 12,
                lineHeight: 1.45,
              }}
            >
              {action.description}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}