import { useState } from "react";

import { Button } from "../../../components/ui/Button";

import { ImportStudentsDialog } from "./ImportStudentsDialog";
import { StudentDialog } from "./StudentDialog";

type Props = {
  onSearch: (value: string) => void;
};

export function StudentToolbar({
  onSearch,
}: Props) {
  const [value, setValue] = useState("");

  const [openStudentDialog, setOpenStudentDialog] =
    useState(false);

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
          marginBottom: 24,
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
            flex: 1,
          }}
        >
          <input
            placeholder="Search students..."
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              onSearch(e.target.value);
            }}
            style={{
              width: 320,
              maxWidth: "100%",
              padding: "12px 14px",
              borderRadius: 12,
              border: "1px solid #d1d5db",
              outline: "none",
            }}
          />

          <select
            style={{
              padding: "12px 14px",
              borderRadius: 12,
              border: "1px solid #d1d5db",
            }}
          >
            <option>All Grades</option>
          </select>

          <select
            style={{
              padding: "12px 14px",
              borderRadius: 12,
              border: "1px solid #d1d5db",
            }}
          >
            <option>All Status</option>
          </select>
        </div>

        <div
          style={{
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <ImportStudentsDialog />

          <Button
            onClick={() =>
              setOpenStudentDialog(true)
            }
          >
            + Add Student
          </Button>
        </div>
      </div>

      <StudentDialog
        open={openStudentDialog}
        onClose={() =>
          setOpenStudentDialog(false)
        }
      />
    </>
  );
}