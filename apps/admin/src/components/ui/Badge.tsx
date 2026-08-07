type Props = {
  children: React.ReactNode;
};

export function Badge({ children }: Props) {
  return (
    <span
      style={{
        background: "#DCFCE7",
        color: "#166534",
        padding: "4px 10px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 600,
      }}
    >
      {children}
    </span>
  );
}