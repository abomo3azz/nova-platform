import { useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";

import { useOrganizations } from "../hooks/useOrganizations";

import { Badge } from "../../../components/ui/Badge";
import { Card } from "../../../components/ui/Card";
import { DataTable } from "../../../components/table/DataTable";
import { DeleteOrganizationDialog } from "../components/DeleteOrganizationDialog";
import { CreateOrganizationDialog } from "../components/CreateOrganizationDialog";
import { EditOrganizationDialog } from "../components/EditOrganizationDialog";
import { PageHeader } from "../../../components/layout/PageHeader";
import { PageActions } from "../../../components/layout/PageActions";
import { SearchInput } from "../../../components/form/SearchInput";


type Organization = {
  id: string;
  nameAr: string;
  nameEn: string;
  slug: string;
  type: "SCHOOL" | "COMPANY";
  status: string;
  primaryColor: string;
  secondaryColor: string;
};

export function OrganizationsPage() {
  const [search, setSearch] =
    useState("");

  const [
    selectedOrganization,
    setSelectedOrganization,
  ] = useState<Organization | null>(
    null,
  );

  const [editOpen, setEditOpen] =
    useState(false);

    const [deleteOpen, setDeleteOpen] =
  useState(false);
  const {
    data,
    isLoading,
    error,
  } = useOrganizations(search);



  if (isLoading) {
    return (
      <h2>
        Loading organizations...
      </h2>
    );
  }

  if (error) {
    return (
      <pre>
        {JSON.stringify(
          error,
          null,
          2,
        )}
      </pre>
    );
  }

  const organizations: Organization[] =
    data ?? [];

  const columns: ColumnDef<Organization>[] =
    [
      {
        accessorKey: "nameAr",
        header: "Arabic Name",
      },
      {
        accessorKey: "nameEn",
        header: "English Name",
      },
      {
        accessorKey: "slug",
        header: "Slug",
      },
      {
        accessorKey: "type",
        header: "Type",
      },
      {
        accessorKey: "status",
        header: "Status",

        cell: ({ row }) => (
          <Badge>
            {row.original.status}
          </Badge>
        ),
      },
      {
        id: "actions",
        header: "Actions",
        enableSorting: false,

        cell: ({ row }) => (
          <div
            style={{
              display: "flex",
              gap: 8,
            }}
          >
            <button
              type="button"
              style={editButtonStyle}
              onClick={() => {
                setSelectedOrganization(
                  row.original,
                );

                setEditOpen(true);
              }}
            >
              ✏ Edit
            </button>

            <button
  style={deleteButtonStyle}
  onClick={() => {
    setSelectedOrganization(row.original);
  setDeleteOpen(true);
  }}
>
  🗑 Delete
</button>
          </div>
        ),
      },
    ];

  return (
    <div
      style={{
        padding: 24,
      }}
    >
      <PageHeader
  title="Organizations"
  description="Manage all organizations in NOVA"
>
  <PageActions>
    <SearchInput
      value={search}
      onChange={setSearch}
      placeholder="Search organizations..."
    />

    <CreateOrganizationDialog />
  </PageActions>
</PageHeader>
      <Card>
        <DataTable
          columns={columns}
          data={organizations}
          emptyMessage="No organizations found."
        />
      </Card>

      <EditOrganizationDialog
        open={editOpen}
        onOpenChange={(
          nextOpen,
        ) => {
          setEditOpen(nextOpen);

          if (!nextOpen) {
            setSelectedOrganization(
              null,
            );
          }
        }}
        organization={
          selectedOrganization
        }
      />

  <DeleteOrganizationDialog
    open={deleteOpen}
    onOpenChange={setDeleteOpen}
    organization={selectedOrganization}
/>
    </div>
  );

  
}

const editButtonStyle = {
  border: "none",
  background: "#2563eb",
  color: "#fff",
  padding: "6px 10px",
  borderRadius: 6,
  cursor: "pointer",
} as const;

const deleteButtonStyle = {
  border: "none",
  background: "#dc2626",
  color: "#fff",
  padding: "6px 10px",
  borderRadius: 6,
  cursor: "pointer",
} as const;