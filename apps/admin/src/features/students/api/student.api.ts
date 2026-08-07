import { api } from "../../../api/api";

import type { Student } from "../types/student";

export async function getStudents(
  search?: string,
): Promise<Student[]> {
  console.log("Authorization =", api.defaults.headers.common.Authorization);
  console.log("Token =", localStorage.getItem("token"));
  const response = await api.get("/students", {
    params: {
      search,
    },
  });

  return response.data.data;
}

export async function getStudent(
  id: string,
): Promise<Student> {
  const response = await api.get(
    `/students/${id}`,
  );

  return response.data.data;
}



export async function createStudent(
  data: any,
) {
  const response = await api.post(
    "/students",
    data,
  );

  return response.data.data;
}


export async function updateStudent(
  id: string,
  data: any,
) {
  const response = await api.put(
    `/students/${id}`,
    data,
  );

  return response.data.data;
}

export async function deleteStudent(
  id: string,
) {
  const response = await api.delete(
    `/students/${id}`,
  );

  return response.data;
}