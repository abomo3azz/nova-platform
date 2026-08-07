import { Button } from "../../../components/ui/Button";
import { Dialog } from "../../../components/ui/Dialog";
import { toast } from "sonner";

import { useDeleteOrganization } from "../hooks/useDeleteOrganization";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  organization: any;
};

export function DeleteOrganizationDialog({
  open,
  onOpenChange,
  organization,
}: Props) {
  const deleteMutation = useDeleteOrganization();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <div
        style={{
          width: 450,
          padding: 28,
        }}
      >
        <h2
          style={{
            marginTop: 0,
            marginBottom: 20,
          }}
        >
          Delete Organization
        </h2>

        <p
          style={{
            color: "#666",
            lineHeight: 1.7,
            marginBottom: 25,
          }}
        >
          Are you sure you want to delete
          <br />

          <strong>
            {organization?.nameEn}
          </strong>

          ?
          <br />
          <br />

          This action cannot be undone.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 12,
          }}
        >
          <Button
  style={{
    background: "#e5e7eb",
    color: "#111",
  }}
  onClick={() => onOpenChange(false)}
>
  Cancel
</Button>

          <Button
            style={{
              background: "#dc2626",
            }}
            disabled={deleteMutation.isPending}
            onClick={() => {
              if (!organization) return;

              deleteMutation.mutate(organization.id, {
                onSuccess: () => {
                  toast.success("Organization deleted");

                  onOpenChange(false);
                },

                onError: () => {
                  toast.error("Failed to delete organization");
                },
              });
            }}
          >
            {deleteMutation.isPending
              ? "Deleting..."
              : "Delete Organization"}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}