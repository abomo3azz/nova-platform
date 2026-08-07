import { useState } from "react";
import axios from "axios";

export default function ImportCenterPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function upload() {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const { data } = await axios.post(
        "http://localhost:4000/api/import/preview",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        },
      );

      setPreview(data.preview);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-8 space-y-6">

      <h1 className="text-3xl font-bold">
        Import Center
      </h1>

      <div className="rounded-lg border p-6 bg-white">

        <input
          type="file"
          accept=".xlsx,.xls,.csv"
          onChange={(e) =>
            setFile(
              e.target.files?.[0] || null,
            )
          }
        />

        <button
          onClick={upload}
          disabled={!file || loading}
          className="mt-4 rounded bg-blue-600 px-6 py-2 text-white"
        >
          {loading
            ? "Uploading..."
            : "Preview"}
        </button>

      </div>

      {preview && (
        <div className="rounded-lg border p-6 bg-white">

          <h2 className="font-bold text-xl mb-4">
            Preview
          </h2>

          <p>
            Total Rows:
            {" "}
            {preview.totalRows}
          </p>

          <p className="mt-3 font-semibold">
            Headers
          </p>

        <table className="mt-4 w-full border-collapse border">
  <thead>
    <tr className="bg-gray-100">
      <th className="border p-2 text-left">
        Excel Column
      </th>

      <th className="border p-2 text-left">
        NOVA Field
      </th>
    </tr>
  </thead>

  <tbody>
    {preview.headers.map((header: string) => (
      <tr key={header}>
        <td className="border p-2">
          {header}
        </td>

        <td className="border p-2">
          {preview.mapping?.[header] ?? (
            <span className="text-red-500">
              Unknown
            </span>
          )}
        </td>
      </tr>
    ))}
  </tbody>
</table>

{preview.errors?.length > 0 && (
  <div className="mt-6 rounded border border-red-300 bg-red-50 p-4">
    <h3 className="mb-3 font-bold text-red-700">
      Validation Errors
    </h3>

    <table className="w-full border-collapse border">
      <thead>
        <tr>
          <th className="border p-2">Row</th>
          <th className="border p-2">Field</th>
          <th className="border p-2">Message</th>
        </tr>
      </thead>

      <tbody>
        {preview.errors.map(
          (error: any, index: number) => (
            <tr key={index}>
              <td className="border p-2">
                {error.row}
              </td>

              <td className="border p-2">
                {error.field}
              </td>

              <td className="border p-2 text-red-600">
                {error.message}
              </td>
            </tr>
          ),
        )}
      </tbody>
    </table>
  </div>
)}

        </div>
      )}

    </div>
  );
}