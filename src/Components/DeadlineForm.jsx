import React, { useState } from "react";

const DeadlineForm = ({ setReminders }) => {
  const [course, setCourse] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const deadline = new Date(date);

    if (!deadline || isNaN(deadline)) {
      alert("⚠️ Please select a valid date.");
      return;
    }

    const today = new Date();
    const diffTime = deadline - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    let message = "";
    if (diffDays > 0) {
      message = `⏳ ${course} expires in ${diffDays} days. Stay on track!`;
    } else if (diffDays === 0) {
      message = `⚡ Today is the last day for ${course}!`;
    } else {
      message = `❌ The deadline for ${course} has already passed.`;
    }

    setReminders(prev => [...prev, { course, date, message }]);
    setCourse("");
    setDate("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="course">Course Name:</label>
      <input
        type="text"
        id="course"
        placeholder="Enter course name"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
        required
      />

      <label htmlFor="date">Access Deadline:</label>
      <input
        type="date"
        id="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />

      <button type="submit">Save Deadline</button>
    </form>
  );
};

export default DeadlineForm;
