type Props = {
  title: string;
  description?: string;
  children?: React.ReactNode;
};

export function PageHeader({
  title,
  description,
  children,
}: Props) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 24,
      }}
    >
      <div>
        <h1
          style={{
            margin: 0,
            fontSize: 28,
          }}
        >
          {title}
        </h1>

        {description && (
          <p
            style={{
              marginTop: 6,
              color: "#666",
            }}
          >
            {description}
          </p>
        )}
      </div>

      {children}
    </div>
  );
}