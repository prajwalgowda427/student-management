import axios from "axios";

const apiOrigin = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");
const STUDENTS_URL = `${apiOrigin}/students`;

const http = axios.create({
  headers: { "Content-Type": "application/json" },
});

export const fetchStudents = async () => {
  const response = await http.get(STUDENTS_URL);
  return response.data;
};

export const fetchStudentById = async (id) => {
  const response = await http.get(`${STUDENTS_URL}/student/${id}`);
  return response.data;
};

export const createStudent = async (student) => {
  const response = await http.post(STUDENTS_URL, student);
  return response.data;
};

export const updateStudent = async (id, student) => {
  const response = await http.put(`${STUDENTS_URL}/update/${id}`, student);
  return response.data;
};

export const deleteStudent = async (id) => {
  await http.delete(`${STUDENTS_URL}/delete/${id}`);
};

export const getErrorMessage = (error) => {
  const data = error?.response?.data;
  if (typeof data === "string" && data.trim()) {
    return data;
  }
  if (data && typeof data === "object") {
    if (typeof data.error === "string") {
      return data.error;
    }
    if (typeof data.message === "string") {
      return data.message;
    }
    const messages = Object.values(data).filter(
      (value) => typeof value === "string" && value.trim()
    );
    if (messages.length > 0) {
      return messages.join(", ");
    }
  }
  if (error?.request) {
    return "Cannot reach the server. Please try again.";
  }
  return error?.message || "Something went wrong. Please try again.";
};
