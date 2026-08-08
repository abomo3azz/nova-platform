export function TeacherToolbar() {
  return (
    <div className="flex justify-between mb-6">
      <input
        placeholder="Search teachers..."
        className="border rounded px-3 py-2 w-80"
      />

      <div className="flex gap-2">
        <button className="btn btn-success">
          Import Teachers
        </button>

        <button className="btn btn-primary">
          Add Teacher
        </button>
      </div>
    </div>
  );
}