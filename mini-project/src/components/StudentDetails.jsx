import React from "react";

function StudentDetails({ student, onBack }) {
  if (!student) return null;

  const isPassed = student.grade !== "F";

  return (
    <section className="card-panel">
      <h2>Student Result Details</h2>

      <div className="details-grid">
        <div className="detail-item">
          <div className="detail-label">Student ID</div>
          <div className="detail-value">#{student.id}</div>
        </div>

        <div className="detail-item">
          <div className="detail-label">Name</div>
          <div className="detail-value">{student.name}</div>
        </div>

        <div className="detail-item">
          <div className="detail-label">Section</div>
          <div className="detail-value">{student.section}</div>
        </div>

        <div className="detail-item">
          <div className="detail-label">Marks</div>
          <div className="detail-value">{student.marks} / 100</div>
        </div>

        <div className="detail-item">
          <div className="detail-label">Grade</div>
          <div className="detail-value">
            <span className={`grade-badge grade-${student.grade}`}>
              {student.grade}
            </span>
          </div>
        </div>

        <div className="detail-item">
          <div className="detail-label">Result Status</div>
          <div className="detail-value">{isPassed ? "PASS" : "FAIL"}</div>
        </div>
      </div>

      <button type="button" className="btn btn-secondary" onClick={onBack}>
        &larr; Back to List
      </button>
    </section>
  );
}

export default StudentDetails;
