import type { ReactNode, FormEvent } from "react";

import { Button } from "../ui/Button";
import { Dialog } from "../ui/Dialog";

type Props = {
  open: boolean;
  title: string;

  onOpenChange: (open: boolean) => void;

  onSubmit: (e: FormEvent<HTMLFormElement>) => void;

  children: ReactNode;

  submitText: string;
  loadingText?: string;

  loading?: boolean;

  submitColor?: string;
};

export function FormDialog({
  open,
  title,
  onOpenChange,
  onSubmit,
  children,
  submitText,
  loadingText = "Saving...",
  loading = false,
  submitColor = "#2563eb",
}: Props) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <form
        onSubmit={onSubmit}
        style={{
          width: 500,
          background: "#fff",
          borderRadius: 12,
          padding: 24,
          boxShadow:
            "0 20px 60px rgba(0,0,0,.18)",
        }}
      >
        <h2
          style={{
            marginTop: 0,
            marginBottom: 24,
          }}
        >
          {title}
        </h2>

        {children}

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 10,
            marginTop: 10,
          }}
        >
          <Button
            type="button"
            onClick={() =>
              onOpenChange(false)
            }
            style={{
              background: "#e5e7eb",
              color: "#111827",
            }}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            disabled={loading}
            style={{
              background: submitColor,
            }}
          >
            {loading
              ? loadingText
              : submitText}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}