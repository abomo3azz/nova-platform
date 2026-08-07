type Props = {
  children: React.ReactNode;
};

export function Card({ children }: Props) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 12,
        padding: 20,
        border: "1px solid #e5e7eb",
        marginBottom: 16,
      }}
    >
      {children}
    </div>
  );
}