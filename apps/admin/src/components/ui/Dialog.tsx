import type { ReactNode } from "react";

type DialogProps = {
  open: boolean;
  title?: string;
  onOpenChange?: (open: boolean) => void;
  children: ReactNode;
};

export function Dialog({
  open,
  title,
  onOpenChange,
  children,
}: DialogProps) {
  if (!open) return null;

  return (
    <div
      onClick={() => onOpenChange?.(false)}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#fff",
          borderRadius: 16,
          minWidth: 520,
          maxWidth: 700,
          boxShadow: "0 25px 50px rgba(0,0,0,.2)",
        }}
      >

        {title && (
  <div
    style={{
      padding: "20px 24px",
      borderBottom: "1px solid #e5e7eb",
      fontWeight: 700,
      fontSize: 18,
    }}
  >
    {title}
  </div>
)}
        {children}
      </div>
    </div>
  );
}