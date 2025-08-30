import React from "react";

const ReminderList = ({ reminders, setReminders }) => {
  const handleDelete = (index) => {
    setReminders(reminders.filter((_, i) => i !== index));
  };
const getColor = (message) => {
  if (message.includes("already passed")) return "#e74c3c"; // red
  if (message.includes("Today")) return "#f1c40f"; // yellow
  return "#27ae60"; // green
};

// In the map


  return (
    <div style={{ marginTop: "20px" }}>
      {reminders.length === 0 ? (
        <p>No deadlines yet. Add one above! 📌</p>
      ) : (
        reminders.map((reminder, index) => (
          <div key={index} className="reminder" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {/* <span>{reminder.message}</span> */}
            <span style={{ color: getColor(reminder.message) }}>{reminder.message}</span>
            <button 
              onClick={() => handleDelete(index)} 
              style={{ marginLeft: "10px", padding: "4px 8px", background: "#e74c3c", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default ReminderList;



