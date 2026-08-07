import { useRef, useState } from "react";
import { Button } from "../../../components/ui/Button";
import { Dialog } from "../../../components/ui/Dialog";
import axios from "axios";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";


export function ImportStudentsDialog() {
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState<any>(null);

  const [loading, setLoading] = useState(false);

  const [file, setFile] = useState<File | null>(null);

  const [step, setStep] = useState<"upload" | "analysis">("upload");
  const inputRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();
  return (
    <>
      <Button
        style={{
          background: "#16a34a",
        }}
        onClick={() => setOpen(true)}
      >
        📊 Import Students
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <div
  style={{
    width: 700,
    maxWidth: "95vw",

    maxHeight: "90vh",

    overflowY: "auto",

    background: "#fff",
    borderRadius: 18,
    padding: 28,
  }}
>
          <h2
            style={{
              marginTop: 0,
            }}
          >
            📊 Import Students
          </h2>

          <p
            style={{
              color: "#64748b",
              marginBottom: 24,
            }}
          >
            Upload your Excel file and let NOVA AI analyze it automatically.
          </p>

          {step === "analysis" && (
            <div
              style={{
                marginTop: 24,
                border: "1px solid #e5e7eb",
                borderRadius: 16,
                padding: 24,
                background: "#f8fafc",
              }}
            >
              <h3
                style={{
                  marginTop: 0,
                }}
              >
                🧠 NOVA AI Analysis
              </h3>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
                  gap: 16,
                  marginTop: 20,
                }}
              >
                <AnalysisCard title="Students" value="1,248" />

                <AnalysisCard title="Grades" value="12" />

                <AnalysisCard title="Classes" value="42" />

                <AnalysisCard title="Duplicates" value="3" />

                <AnalysisCard title="Missing Phones" value="18" />

                <AnalysisCard title="Errors" value="0" />
              </div>

              <div
                style={{
                  marginTop: 24,
                  padding: 16,
                  background: "#ecfeff",
                  borderRadius: 12,
                }}
              >
                ✅ NOVA AI successfully mapped all columns automatically.
              </div>
            </div>
          )}
          <input
            ref={inputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            hidden
            onChange={(e) => {
              if (e.target.files?.length) {
                setFile(e.target.files[0]);
              }
            }}
          />

          <div
            onClick={() => inputRef.current?.click()}
            style={{
              border: "2px dashed #cbd5e1",
              borderRadius: 18,
              padding: 50,
              textAlign: "center",
              cursor: "pointer",
              background: "#f8fafc",
            }}
          >
            <div
              style={{
                fontSize: 60,
              }}
            >
              📄
            </div>

            <h3>Drop Excel here</h3>

            <p
              style={{
                color: "#64748b",
              }}
            >
              or click to browse
            </p>

            <p
              style={{
                fontSize: 13,
                color: "#94a3b8",
              }}
            >
              Supported: XLSX • XLS • CSV
            </p>
          </div>

          {file && (
            <div
              style={{
                marginTop: 22,
                padding: 18,
                borderRadius: 12,
                background: "#ecfdf5",
                border: "1px solid #86efac",
              }}
            >
              <strong>Selected File</strong>

              <div
                style={{
                  marginTop: 8,
                }}
              >
                {file.name}
              </div>
            </div>
          )}

          <div
            style={{
              marginTop: 28,
              background: "#f8fafc",
              borderRadius: 14,
              padding: 20,
            }}
          >
            <strong>NOVA AI will detect automatically:</strong>

            <ul
              style={{
                marginBottom: 0,
                marginTop: 14,
                lineHeight: 2,
              }}
            >
              <li>Student Name</li>
              <li>Grade</li>
              <li>Section</li>
              <li>Parent Name</li>
              <li>Phone Numbers</li>
              <li>Bus Route</li>
              <li>Fees Status</li>
            </ul>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 12,
              marginTop: 28,
            }}
          >
            <Button type="button" onClick={() => setOpen(false)}>
              Cancel
            </Button>

  <Button
  onClick={executeImport}
  disabled={loading}
  style={{
    background: "#16a34a",
  }}
>
  {loading
    ? "Importing..."
    : "Import Students"}
</Button>
          </div>
        </div>
      </Dialog>
    </>
  );

  function AnalysisCard({ title, value }: { title: string; value: string }) {
    return (
      <div
        style={{
          background: "#fff",
          border: "1px solid #e5e7eb",
          borderRadius: 14,
          padding: 18,
        }}
      >
        <div
          style={{
            color: "#64748b",
          }}
        >
          {title}
        </div>

        <div
          style={{
            marginTop: 10,
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          {value}
        </div>
      </div>
    );
  }

  async function analyzeFile() {
  if (!file) return;

  try {
    setLoading(true);

    const formData = new FormData();

    formData.append("file", file);

    const { data } =
      await axios.post(
        "http://localhost:4000/api/import/preview",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        },
      );

    setPreview(data);

    setStep("analysis");
  } catch (error) {
    console.error(error);

  toast.error("Failed to analyze file.");
  } finally {
    setLoading(false);
  }
}


async function executeImport() {
  if (!file) return;

  try {
    setLoading(true);

    const formData = new FormData();

    formData.append("file", file);

    const { data } =
      await axios.post(
        "http://localhost:4000/api/import/students",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        },
      );

toast.success(
  `${data.imported} student(s) imported successfully.`,
);

if (data.skipped > 0) {
  toast.warning(
    `${data.skipped} student(s) skipped.`,
  );
}

await queryClient.invalidateQueries({
  queryKey: ["students"],
});

setPreview(null);
setFile(null);
setStep("upload");
setOpen(false);

    // هنضيف Refresh للطلاب بعد الخطوة الجاية
  } catch (error) {
    console.error(error);

    toast.error("Import failed.");
  } finally {
    setLoading(false);
  }
}
}
