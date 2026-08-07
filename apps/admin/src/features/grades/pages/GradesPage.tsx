import { useState } from "react";

import { Button } from "../../../components/ui/Button";
import { Card } from "../../../components/ui/Card";
import { Table } from "../../../components/ui/Table";

import { CreateGradeDialog } from "../components/CreateGradeDialog";
import { useGrades } from "../hooks/useGrades";

export function GradesPage() {
  
  const [createOpen, setCreateOpen] =
    useState(false);

  const {
    data = [],
    isLoading,
    error,
  } = useGrades();

  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
          flexWrap: "wrap",
          marginBottom: 20,
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: 30,
            }}
          >
            Grades
          </h1>

          <p
            style={{
              color: "#64748b",
              marginTop: 6,
              marginBottom: 0,
            }}
          >
            Manage school grades
          </p>
        </div>

        <Button
          onClick={() =>
            setCreateOpen(true)
          }
        >
          + Add Grade
        </Button>
      </div>

      <Card>
        {isLoading ? (
          <p>Loading grades...</p>
        ) : error ? (
          <p style={{ color: "#dc2626" }}>
            Failed to load grades.
          </p>
        ) : data.length === 0 ? (
          <p
            style={{
              textAlign: "center",
              color: "#64748b",
              padding: 30,
            }}
          >
            No grades found.
          </p>
        ) : (
          <div
            style={{
              width: "100%",
              overflowX: "auto",
            }}
          >
            <Table>
              <thead>
                <tr>
                  <th style={headerCellStyle}>
                    Grade
                  </th>

                  <th style={headerCellStyle}>
                    Academic Year
                  </th>

                  <th
                    style={{
                      ...headerCellStyle,
                      textAlign: "center",
                    }}
                  >
                    Order
                  </th>

                  <th
                    style={{
                      ...headerCellStyle,
                      textAlign: "center",
                    }}
                  >
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {data.map((grade) => (
                  <tr key={grade.id}>
                    <td style={bodyCellStyle}>
                      {grade.name}
                    </td>

                    <td style={bodyCellStyle}>
                      {grade.academicYear.name}
                    </td>

                    <td
                      style={{
                        ...bodyCellStyle,
                        textAlign: "center",
                      }}
                    >
                      {grade.order}
                    </td>

                    <td
                      style={{
                        ...bodyCellStyle,
                        textAlign: "center",
                      }}
                    >
                      ✏️ &nbsp;&nbsp; 🗑️
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        )}
      </Card>

      <CreateGradeDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
      />
    </>
  );
}

const headerCellStyle = {
  padding: 12,
  textAlign: "left",
  borderBottom: "1px solid #e5e7eb",
  whiteSpace: "nowrap",
} as const;

const bodyCellStyle = {
  padding: 14,
  borderBottom: "1px solid #f1f5f9",
  whiteSpace: "nowrap",
} as const;