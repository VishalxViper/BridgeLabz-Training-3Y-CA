const API_URL = "http://localhost:5000/students";

export async function getAllStudents() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`Failed to load students (HTTP ${response.status})`);
  }
  return response.json();
}

export async function createStudent(studentData) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(studentData),
  });
  if (!response.ok) {
    throw new Error(`Failed to add student (HTTP ${response.status})`);
  }
  return response.json();
}

export async function updateStudent(id, studentData) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(studentData),
  });
  if (!response.ok) {
    throw new Error(`Failed to update student (HTTP ${response.status})`);
  }
  return response.json();
}

export async function deleteStudent(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error(`Failed to delete student (HTTP ${response.status})`);
  }
  return true;
}
