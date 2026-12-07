import React, { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import {
  getAllStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [viewMode, setViewMode] = useState("list"); // "list" | "add" | "edit" | "details"
  const [isLoading, setIsLoading] = useState(false);

  // Manual fetch triggered ONLY via the "Load Students" button
  async function handleLoadStudents() {
    setIsLoading(true);
    try {
      const data = await getAllStudents();
      setStudents(data);
    } catch (error) {
      alert(`Error loading students: ${error.message}. Make sure JSON Server is running on port 5000.`);
    } finally {
      setIsLoading(false);
    }
  }

  function handleOpenAddForm() {
    setSelectedStudent(null);
    setViewMode("add");
  }

  function handleOpenEditForm(student) {
    setSelectedStudent(student);
    setViewMode("edit");
  }

  function handleOpenDetails(student) {
    setSelectedStudent(student);
    setViewMode("details");
  }

  async function handleFormSubmit(formData) {
    try {
      if (viewMode === "edit" && selectedStudent) {
        await updateStudent(selectedStudent.id, formData);
        alert('Student updated successfully! Click "Load Students" to refresh the list.');
      } else {
        await createStudent(formData);
        alert('Student added successfully! Click "Load Students" to refresh the list.');
      }
      setSelectedStudent(null);
      setViewMode("list");
    } catch (error) {
      alert(`Operation failed: ${error.message}`);
    }
  }

  async function handleDeleteStudent(id) {
    const confirmed = window.confirm(`Are you sure you want to delete student #${id}?`);
    if (!confirmed) return;

    try {
      await deleteStudent(id);
      alert('Student deleted successfully! Click "Load Students" to refresh the list.');
    } catch (error) {
      alert(`Delete failed: ${error.message}`);
    }
  }

  return (
    <main className="app-container">
      <header className="app-header">
        <div>
          <h1>Student Result Management System</h1>
          <p className="subtitle">
            React (useState only) + JSON Server CRUD &bull; Run backend on port 5000
          </p>
        </div>
      </header>

      {viewMode === "list" && (
        <StudentList
          students={students}
          isLoading={isLoading}
          onLoadStudents={handleLoadStudents}
          onAddClick={handleOpenAddForm}
          onEditClick={handleOpenEditForm}
          onDeleteClick={handleDeleteStudent}
          onViewDetailsClick={handleOpenDetails}
        />
      )}

      {(viewMode === "add" || viewMode === "edit") && (
        <StudentForm
          initialStudent={viewMode === "edit" ? selectedStudent : null}
          onSubmitForm={handleFormSubmit}
          onCancel={() => {
            setSelectedStudent(null);
            setViewMode("list");
          }}
        />
      )}

      {viewMode === "details" && (
        <StudentDetails
          student={selectedStudent}
          onBack={() => {
            setSelectedStudent(null);
            setViewMode("list");
          }}
        />
      )}
    </main>
  );
}

export default App;
