type Props = {
  children: React.ReactNode;
};

export function PageActions({
  children,
}: Props) {
  return (
    <div
      style={{
        display: "flex",
        gap: 12,
        alignItems: "center",
      }}
    >
      {children}
    </div>
  );
}