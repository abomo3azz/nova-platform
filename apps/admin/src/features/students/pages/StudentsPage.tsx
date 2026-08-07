import { useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Card } from "../../../components/ui/Card";
import { Button } from "../../../components/ui/Button";
import { DataTable } from "../../../components/table/DataTable";

import { StudentToolbar } from "../components/StudentToolbar";
import { StudentDialog } from "../components/StudentDialog";

import { useStudents } from "../hooks/useStudents";
import { useDeleteStudent } from "../hooks/useDeleteStudent";

import type { Student } from "../types/student";

export function StudentsPage() {
  const [search, setSearch] = useState("");

  const [selectedStudent, setSelectedStudent] =
    useState<Student | null>(null);

  const [openEditDialog, setOpenEditDialog] =
    useState(false);

  const deleteStudent =
    useDeleteStudent();

  const {
    data,
    isLoading,
    error,
  } = useStudents(search);

  if (isLoading) {
    return <h2>Loading students...</h2>;
  }

  if (error) {
    return (
      <pre>
        {JSON.stringify(error, null, 2)}
      </pre>
    );
  }

  const students = data ?? [];

  async function handleDelete(
    student: Student,
  ) {
    const confirmed = window.confirm(
      `Delete ${student.fullName} ?`,
    );

    if (!confirmed) return;

    try {
      await deleteStudent.mutateAsync(
        student.id,
      );

      toast.success(
        "Student deleted successfully",
      );
    } catch {
      toast.error(
        "Failed to delete student",
      );
    }
  }

  const columns: ColumnDef<Student>[] = [
    {
      accessorKey: "studentCode",
      header: "Code",
    },

    {
      accessorKey: "fullName",
      header: "Student",
    },

    {
      accessorFn: (row) =>
        row.grade.name,

      id: "grade",

      header: "Grade",
    },

    {
      accessorFn: (row) =>
        row.academicYear.name,

      id: "academicYear",

      header: "Academic Year",
    },

    {
      accessorFn: (row) =>
        row.classroom.name,

      id: "classroom",

      header: "Classroom",
    },

    {
      accessorKey: "parentName",

      header: "Parent",
    },

    {
      accessorKey: "fatherPhone",

      header: "Phone",
    },

    {
      accessorKey: "status",

      header: "Status",
    },

    {
      id: "actions",

      header: "Actions",

      cell: ({ row }) => (
        <div
          style={{
            display: "flex",
            gap: 8,
          }}
        >
          <Button
            onClick={() => {
              setSelectedStudent(
                row.original,
              );

              setOpenEditDialog(true);
            }}
          >
            <Pencil size={16} />
          </Button>

          <Button
            style={{
              background:
                "#dc2626",
            }}
            onClick={() =>
              handleDelete(
                row.original,
              )
            }
          >
            <Trash2 size={16} />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <>
      <h1
        style={{
          margin: 0,
          fontSize: 32,
        }}
      >
        Students
      </h1>

      <p
        style={{
          color: "#64748b",
          marginTop: 8,
          marginBottom: 30,
        }}
      >
        Manage all students
      </p>

      <StudentToolbar
        onSearch={setSearch}
      />

      <Card>
        <DataTable
          columns={columns}
          data={students}
          emptyMessage="No students found."
        />
      </Card>

      <StudentDialog
        open={openEditDialog}
        student={selectedStudent}
        onClose={() => {
          setSelectedStudent(null);
          setOpenEditDialog(false);
        }}
      />
    </>
  );
}