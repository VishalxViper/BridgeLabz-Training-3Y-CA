import React, { useState } from "react";

function StudentList({
  students,
  isLoading,
  onLoadStudents,
  onAddClick,
  onEditClick,
  onDeleteClick,
  onViewDetailsClick,
}) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredStudents = students.filter((student) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;
    return (
      student.name.toLowerCase().includes(query) ||
      student.section.toLowerCase().includes(query) ||
      student.grade.toLowerCase().includes(query)
    );
  });

  return (
    <section>
      <div className="toolbar">
        <button type="button" className="btn btn-primary" onClick={onLoadStudents}>
          Load Students
        </button>
        <button type="button" className="btn btn-success" onClick={onAddClick}>
          + Add Student
        </button>
        <input
          type="text"
          className="search-input"
          placeholder="Filter loaded students by name, section, or grade..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {isLoading && <div className="loading-banner">Loading student records...</div>}

      {filteredStudents.length === 0 ? (
        <div className="empty-state">
          No students displayed. Click <strong>Load Students</strong> to fetch records from JSON Server.
        </div>
      ) : (
        <table className="student-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Section</th>
              <th>Marks</th>
              <th>Grade</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.section}</td>
                <td>{student.marks}</td>
                <td>
                  <span className={`grade-badge grade-${student.grade}`}>
                    {student.grade}
                  </span>
                </td>
                <td>
                  <div className="action-group">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onViewDetailsClick(student)}
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      className="btn btn-warning btn-sm"
                      onClick={() => onEditClick(student)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => onDeleteClick(student.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default StudentList;
