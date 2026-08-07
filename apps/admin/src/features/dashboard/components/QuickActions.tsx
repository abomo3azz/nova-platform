type Action = {
  title: string;
  icon: string;
};

const actions: Action[] = [
  {
    title: "Add Student",
    icon: "👨‍🎓",
  },
  {
    title: "Add Teacher",
    icon: "👨‍🏫",
  },
  {
    title: "Upload Document",
    icon: "📄",
  },
  {
    title: "Import Excel",
    icon: "📊",
  },
  {
    title: "Train AI",
    icon: "🧠",
  },
  {
    title: "Generate Report",
    icon: "📈",
  },
];

export function QuickActions() {
  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: 18,
        padding: 24,
      }}
    >
      <h3
        style={{
          marginTop: 0,
          marginBottom: 20,
        }}
      >
        Quick Actions
      </h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
window.innerWidth < 768
  ? "1fr"
  : "repeat(auto-fit,minmax(260px,1fr))",
          gap: 16,
        }}
      >
        {actions.map((action) => (
          <button
            key={action.title}
            style={{
              height: 120,
              border: "1px solid #e5e7eb",
              borderRadius: 14,
              background: "#fff",
              cursor: "pointer",
              transition: ".2s",
              fontSize: 16,
              fontWeight: 600,
            }}
          >
            <div
              style={{
                fontSize: 34,
                marginBottom: 14,
              }}
            >
              {action.icon}
            </div>

            {action.title}
          </button>
        ))}
      </div>
    </div>
  );
}