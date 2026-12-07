import React, { useState } from "react";

function computeGradeFromMarks(numericMarks) {
  if (numericMarks >= 80) return "A";
  if (numericMarks >= 65) return "B";
  if (numericMarks >= 50) return "C";
  return "F";
}

function StudentForm({ initialStudent, onSubmitForm, onCancel }) {
  const isEditMode = Boolean(initialStudent);

  const [name, setName] = useState(initialStudent ? initialStudent.name : "");
  const [section, setSection] = useState(initialStudent ? initialStudent.section : "");
  const [marks, setMarks] = useState(initialStudent ? String(initialStudent.marks) : "");
  const [grade, setGrade] = useState(initialStudent ? initialStudent.grade : "A");
  const [validationError, setValidationError] = useState("");

  function handleMarksChange(value) {
    setMarks(value);
    const parsed = Number(value);
    if (!Number.isNaN(parsed) && value.trim() !== "") {
      setGrade(computeGradeFromMarks(parsed));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedSection = section.trim().toUpperCase();
    const numericMarks = Number(marks);

    if (!trimmedName) {
      setValidationError("Student name is required.");
      return;
    }
    if (!trimmedSection) {
      setValidationError("Section is required.");
      return;
    }
    if (marks.trim() === "" || Number.isNaN(numericMarks) || numericMarks < 0 || numericMarks > 100) {
      setValidationError("Marks must be a valid number between 0 and 100.");
      return;
    }

    setValidationError("");
    onSubmitForm({
      name: trimmedName,
      section: trimmedSection,
      marks: numericMarks,
      grade,
    });
  }

  return (
    <section className="card-panel">
      <h2>{isEditMode ? `Edit Student #${initialStudent.id}` : "Add New Student"}</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="studentName">Student Name</label>
          <input
            id="studentName"
            type="text"
            placeholder="e.g., Vishal Kumar"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="studentSection">Section</label>
          <input
            id="studentSection"
            type="text"
            placeholder="e.g., CA"
            value={section}
            onChange={(e) => setSection(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="studentMarks">Marks (0 - 100)</label>
          <input
            id="studentMarks"
            type="number"
            min="0"
            max="100"
            placeholder="e.g., 88"
            value={marks}
            onChange={(e) => handleMarksChange(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="studentGrade">Grade</label>
          <select
            id="studentGrade"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="F">F</option>
          </select>
        </div>

        {validationError && <p className="error-text">{validationError}</p>}

        <div className="action-group">
          <button type="submit" className="btn btn-success">
            {isEditMode ? "Save Changes" : "Add Student"}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

export default StudentForm;
