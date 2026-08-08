import axios from "axios";

const API = "http://localhost:4000/api/teachers";

export async function getTeachers() {
  const { data } = await axios.get(API);
  return data.teachers;
}