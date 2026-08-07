type Props = {
  children: React.ReactNode;
};

export function Table({ children }: Props) {
  return (
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
      }}
    >
      {children}
    </table>
  );
}