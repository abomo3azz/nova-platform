import { useTeachers } from "../hooks/useTeachers";

export function TeachersTable() {
  const { data, isLoading } = useTeachers();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!data?.length) {
    return <div>No teachers found.</div>;
  }

  return (
    <table className="w-full">
      <thead>
        <tr>
          <th>Code</th>
          <th>Name</th>
          <th>Phone</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {data.map((teacher: any) => (
          <tr key={teacher.id}>
            <td>{teacher.teacherCode}</td>
            <td>{teacher.fullName}</td>
            <td>{teacher.phone}</td>
            <td>{teacher.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}