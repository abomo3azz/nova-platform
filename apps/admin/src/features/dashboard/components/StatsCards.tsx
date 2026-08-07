const stats = [
  {
    title: "Robot",
    value: "Online",
    icon: "🤖",
    color: "#22c55e",
  },
  {
    title: "AI Brain",
    value: "Ready",
    icon: "🧠",
    color: "#2563eb",
  },
  {
    title: "Students",
    value: "1,260",
    icon: "👨‍🎓",
    color: "#9333ea",
  },
  {
    title: "Documents",
    value: "324",
    icon: "📄",
    color: "#f59e0b",
  },
];

export function StatsCards() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
window.innerWidth < 768
  ? "1fr"
  : "repeat(auto-fit,minmax(260px,1fr))",
        gap: 20,
      }}
    >
      {stats.map((item) => (
        <div
          key={item.title}
          style={{
            background: "#fff",
            border: "1px solid #e5e7eb",
            borderRadius: 18,
            padding: 22,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                color: "#64748b",
                fontWeight: 600,
              }}
            >
              {item.title}
            </span>

            <span
              style={{
                fontSize: 24,
              }}
            >
              {item.icon}
            </span>
          </div>

          <div
            style={{
              marginTop: 18,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: item.color,
              }}
            />

            <span
              style={{
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              {item.value}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}