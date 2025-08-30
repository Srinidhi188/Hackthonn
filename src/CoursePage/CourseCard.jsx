import React from "react";

const CourseCard = ({ course, onDelete, onUpdateProgress }) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "10px",
        padding: "15px",
        marginBottom: "15px",
      }}
    >
      <h3>{course.name}</h3>
      <p>📌 Platform: {course.platform || "N/A"}</p>
      <p>⏳ Deadline: {course.deadline}</p>
      <p>📊 Progress: {course.progress}%</p>

      <input
        type="range"
        min="0"
        max="100"
        value={course.progress}
        onChange={(e) => onUpdateProgress(course.id, parseInt(e.target.value))}
        style={{ width: "100%" }}
      />

      <button
        onClick={() => onDelete(course.id)}
        style={{
          marginTop: "10px",
          background: "red",
          color: "white",
          border: "none",
          padding: "8px 12px",
          borderRadius: "6px",
        }}
      >
        Delete
      </button>
    </div>
  );
};

export default CourseCard;
