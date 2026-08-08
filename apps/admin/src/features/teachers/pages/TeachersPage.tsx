import { TeacherToolbar } from "../components/TeacherToolbar";
import { TeachersTable } from "../components/TeachersTable";

export default function TeachersPage() {
  return (
    <div className="space-y-6">
      <TeacherToolbar />

      <TeachersTable />
    </div>
  );
}