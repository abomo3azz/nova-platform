const activities = [
  {
    title: "Ahmed added a new student",
    time: "2 minutes ago",
  },
  {
    title: "Sara uploaded School Guide.pdf",
    time: "10 minutes ago",
  },
  {
    title: "AI finished indexing documents",
    time: "18 minutes ago",
  },
  {
    title: "Bus schedule updated",
    time: "1 hour ago",
  },
];

export function RecentActivity() {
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
        Recent Activity
      </h3>

      {activities.map((item) => (
        <div
          key={item.title}
          style={{
            padding: "14px 0",
            borderBottom: "1px solid #f1f5f9",
          }}
        >
          <div
            style={{
              fontWeight: 600,
            }}
          >
            {item.title}
          </div>

          <div
            style={{
              marginTop: 4,
              color: "#64748b",
              fontSize: 14,
            }}
          >
            {item.time}
          </div>
        </div>
      ))}
    </div>
  );
}