import React, { useState } from "react";

const events = ["Coding Competition", "Technical Fest", "Sports Meet", "Cultural Fest"];

export default function App() {
  const [students, setStudents] = useState([]);

  function register(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    setStudents([...students, Object.fromEntries(form)]);
    e.target.reset();
    alert("Event Registered!");
  }

  return (
    <main style={{ maxWidth: 600, margin: "40px auto", padding: 20, fontFamily: "Arial" }}>
      <h1>College Events</h1>
      <h3>Available Events</h3>
      {events.map((event) => <p key={event}>{event}</p>)}

      <h2>Registration Form</h2>
      <form onSubmit={register}>
        <input name="name" placeholder="Student Name" required /><br /><br />
        <input name="roll" placeholder="Roll Number" required /><br /><br />
        <input name="branch" placeholder="Branch" required /><br /><br />
        <select name="event" required defaultValue="">
          <option value="" disabled>Select Event</option>
          {events.map((event) => <option key={event}>{event}</option>)}
        </select><br /><br />
        <input name="email" type="email" placeholder="Email" required /><br /><br />
        <button type="submit">Register</button>
      </form>

      <h3>Registered Students</h3>
      {students.map((student, i) => <p key={i}>{student.name} - {student.roll} - {student.event}</p>)}
    </main>
  );
}
