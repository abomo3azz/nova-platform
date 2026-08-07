type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export function SearchInput({
  value,
  onChange,
  placeholder = "Search...",
}: Props) {
  return (
    <input
      value={value}
      placeholder={placeholder}
      onChange={(e) =>
        onChange(e.target.value)
      }
      style={{
        width: 320,
        padding: "10px 14px",
        borderRadius: 8,
        border: "1px solid #ddd",
      }}
    />
  );
}