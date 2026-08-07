export function AIStatusCard() {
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
          marginBottom: 20,
        }}
      >
        AI Status
      </h3>

      <div
        style={{
          display: "grid",
          gap: 12,
        }}
      >
        <Status
          label="Connection"
          value="Connected"
          color="#16a34a"
        />

        <Status
          label="Model"
          value="GPT-5.5"
        />

        <Status
          label="Memory"
          value="Enabled"
        />

        <Status
          label="Tools"
          value="Students Ready"
        />
      </div>
    </div>
  );
}

function Status({
  label,
  value,
  color = "#111827",
}: {
  label: string;

  value: string;

  color?: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent:
          "space-between",
      }}
    >
      <span>{label}</span>

      <strong
        style={{
          color,
        }}
      >
        {value}
      </strong>
    </div>
  );
}