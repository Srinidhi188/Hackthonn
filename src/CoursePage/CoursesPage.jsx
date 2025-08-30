import React, { useState } from "react";
// import CourseCard from "../Components/CourseCard";  // ✅ Use CourseCard here
import CourseCard from "./CourseCard"; 
const CoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [newCourse, setNewCourse] = useState({
    name: "",
    platform: "",
    deadline: "",
  });

  const addCourse = (e) => {
    e.preventDefault();
    if (!newCourse.name || !newCourse.deadline) return;

    setCourses([...courses, { ...newCourse, id: Date.now(), progress: 0 }]);
    setNewCourse({ name: "", platform: "", deadline: "" });
  };

  const deleteCourse = (id) => {
    setCourses(courses.filter((c) => c.id !== id));
  };

  const updateProgress = (id, progress) => {
    setCourses(
      courses.map((c) => (c.id === id ? { ...c, progress } : c))
    );
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      <h2>📚 My Courses</h2>
      <form onSubmit={addCourse} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Course Name"
          value={newCourse.name}
          onChange={(e) => setNewCourse({ ...newCourse, name: e.target.value })}
          style={{ width: "100%", marginBottom: "8px", padding: "8px" }}
        />
        <input
          type="text"
          placeholder="Platform (e.g. Coursera)"
          value={newCourse.platform}
          onChange={(e) =>
            setNewCourse({ ...newCourse, platform: e.target.value })
          }
          style={{ width: "100%", marginBottom: "8px", padding: "8px" }}
        />
        <input
          type="date"
          value={newCourse.deadline}
          onChange={(e) =>
            setNewCourse({ ...newCourse, deadline: e.target.value })
          }
          style={{ width: "100%", marginBottom: "8px", padding: "8px" }}
        />
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            background: "#3498db",
            color: "white",
            border: "none",
            borderRadius: "8px",
          }}
        >
          Add Course
        </button>
      </form>

      {courses.length === 0 ? (
        <p>No courses yet. Add one above!</p>
      ) : (
        courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onDelete={deleteCourse}
            onUpdateProgress={updateProgress}
          />
        ))
      )}
    </div>
  );
};

export default CoursesPage;
