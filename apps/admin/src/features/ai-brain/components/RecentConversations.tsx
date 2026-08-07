export function RecentConversations() {
  return (
    <div
      style={{
        background: "#ffffff",

        border: "1px solid #e5e7eb",

        borderRadius: 18,

        padding: 20,
      }}
    >
      <h3
        style={{
          marginTop: 0,
        }}
      >
        Recent Conversations
      </h3>

      <div
        style={{
          display: "grid",

          gap: 16,

          marginTop: 20,
        }}
      >
        <Conversation
          title="Add Student"
        />

        <Conversation
          title="School Dashboard"
        />

        <Conversation
          title="Attendance Report"
        />
      </div>
    </div>
  );
}

function Conversation({
  title,
}: {
  title: string;
}) {
  return (
    <div
      style={{
        paddingBottom: 12,

        borderBottom:
          "1px solid #f1f5f9",
      }}
    >
      {title}
    </div>
  );
}