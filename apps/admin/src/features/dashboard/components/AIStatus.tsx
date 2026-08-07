const status = [
  ["🤖 Robot", "Online", "#22c55e"],
  ["🧠 AI Brain", "Ready", "#2563eb"],
  ["📄 Documents", "324 Indexed", "#f59e0b"],
  ["☁ API", "Connected", "#22c55e"],
];

export function AIStatus() {
  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: 18,
        padding: 24,
        height: "100%",
      }}
    >
      <h3
        style={{
          marginTop: 0,
          marginBottom: 20,
        }}
      >
        AI Status
      </h3>

      {status.map(([title, value, color]) => (
        <div
          key={String(title)}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "14px 0",
            borderBottom: "1px solid #f1f5f9",
          }}
        >
          <span>{title}</span>

          <span
            style={{
              color: String(color),
              fontWeight: 700,
            }}
          >
            {value}
          </span>
        </div>
      ))}
    </div>
  );
}