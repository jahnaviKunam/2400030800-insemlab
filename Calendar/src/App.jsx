import React, { useState } from "react";

const EVENTS = [
  { date: "2025-10-02", title: "Gandhi Jayanti", desc: "National holiday celebration across India." },
  { date: "2025-10-08", title: "Project Review", desc: "Internal review of your ongoing project progress." },
  { date: "2025-10-12", title: "Workshop", desc: "Web development hands-on workshop in the computer lab." },
  { date: "2025-10-15", title: "Mid-Term Exam", desc: "Mid-term exams begin at 9:00 AM sharp." },
  { date: "2025-10-18", title: "TechnoFest 2025", desc: "Annual technical fest with coding, robotics, and innovation." },
  { date: "2025-10-22", title: "Final Submission", desc: "Deadline to upload your final project report." },
  { date: "2025-10-25", title: "NPTEL Exam", desc: "NPTEL certification exam — bring your admit card!" },
  { date: "2025-10-28", title: "Industrial Visit", desc: "Trip to TCS Hyderabad for industrial exposure." },
  { date: "2025-10-31", title: "Halloween Meetup", desc: "Fun costume event by the student council." },
];

function App() {
  const formatDate = (date) => new Date(date).toISOString().slice(0, 10);
  const [selectedDate, setSelectedDate] = useState(formatDate(new Date()));

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const eventsForDate = EVENTS.filter((event) => event.date === selectedDate);

  return (
    <div
      style={{
        fontFamily: "Poppins, sans-serif",
        background: "linear-gradient(135deg, #e6f0ff, #e6fff9)",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "#ffffff",
          borderRadius: "16px",
          padding: "40px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
          width: "90%",
          maxWidth: "500px",
          textAlign: "center",
        }}
      >
        {/* 🗓️ Header */}
        <h1 style={{ color: "#004aad", marginBottom: "8px" }}>
          {today.toLocaleString("en-US", { month: "long", year: "numeric" })}
        </h1>
        <p style={{ color: "#555" }}>Click a date to view scheduled events</p>

        {/* 📅 Calendar Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 1fr)",
            gap: "8px",
            margin: "25px auto",
          }}
        >
          {days.map((day) => {
            const dateStr = formatDate(new Date(year, month, day));
            const isSelected = dateStr === selectedDate;
            const hasEvent = EVENTS.some((event) => event.date === dateStr);

            return (
              <div
                key={day}
                onClick={() => setSelectedDate(dateStr)}
                style={{
                  padding: "12px",
                  borderRadius: "10px",
                  backgroundColor: isSelected
                    ? "#007bff"
                    : hasEvent
                    ? "#fff8cc"
                    : "#f9f9f9",
                  color: isSelected ? "#fff" : "#333",
                  fontWeight: isSelected ? "bold" : "normal",
                  cursor: "pointer",
                  transition: "0.3s",
                  boxShadow: isSelected
                    ? "0 0 10px rgba(0, 123, 255, 0.4)"
                    : "0 2px 5px rgba(0,0,0,0.1)",
                }}
              >
                {day}
              </div>
            );
          })}
        </div>

        {/* 📝 Event Display */}
        <div
          style={{
            backgroundColor: "#f8fbff",
            borderRadius: "12px",
            padding: "20px",
            boxShadow: "0 3px 8px rgba(0,0,0,0.05)",
          }}
        >
          <h2 style={{ color: "#004aad" }}>Events on {selectedDate}</h2>
          {eventsForDate.length > 0 ? (
            eventsForDate.map((event, index) => (
              <div key={index} style={{ margin: "12px 0" }}>
                <h4 style={{ margin: "5px 0", color: "#1a73e8" }}>{event.title}</h4>
                <p style={{ margin: 0, color: "#555" }}>{event.desc}</p>
              </div>
            ))
          ) : (
            <p style={{ color: "#777" }}>No events on this date.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
