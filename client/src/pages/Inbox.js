import React, { useEffect, useState } from "react";
import "./Inbox.css"; // Ensure this CSS file exists and is correct

const Inbox = () => {
  // Use useState to manage messages
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true); // Add loading state

  useEffect(() => {
    // Simulate fetching from backend
    // In a real app, replace this with an axios call, e.g., axios.get('/api/inbox')
    setLoading(true);
    setTimeout(() => {
      setMessages([
        {
          id: 1,
          sender: "John Doe",
          subject: "Interview Scheduled",
          message: "Your candidate has been scheduled for an interview.",
          date: "2025-10-12",
          status: "Unread", // Use 'Unread' and 'Read' consistently
        },
        {
          id: 2,
          sender: "Jane Smith",
          subject: "Candidate Shortlisted",
          message: "The candidate you referred has been shortlisted.",
          date: "2025-10-10",
          status: "Read",
        },
        {
          id: 3,
          sender: "HR System",
          subject: "Offer Letter Generated",
          message: "An offer letter has been sent to the candidate.",
          date: "2025-10-09",
          status: "Unread",
        },
      ]);
      setLoading(false); // Set loading to false after data is set
    }, 800);
  }, []); // Empty array ensures this runs only once on mount

  // Function to toggle the read status
  const toggleReadStatus = (id) => {
    setMessages(
      messages.map((msg) =>
        msg.id === id
          ? { ...msg, status: msg.status === "Read" ? "Unread" : "Read" }
          : msg
      )
    );
    // TODO: Add API call here in a real app to update status on the backend
    // e.g., axios.put(`/api/inbox/${id}/status`, { status: newStatus });
  };

  if (loading) {
     return <div className="inbox-container"><p className="loading">Loading messages...</p></div>; // Or a spinner component
  }

  return (
    <div className="inbox-container">
      <h2>Inbox</h2> {/* Corrected heading capitalization */}
      <p className="subtitle">Stay updated with your recruiting activity</p>

      {messages.length === 0 ? (
        <p className="empty">No messages yet.</p>
      ) : (
        <div className="message-list">
          {messages.map((msg) => (
            <div
              key={msg.id}
              // Add onClick to the card to toggle status
              onClick={() => toggleReadStatus(msg.id)}
              // Add a class to indicate it's clickable
              className={`message-card ${msg.status === "Unread" ? "unread" : ""} clickable`}
            >
              <div className="message-header">
                <h4>{msg.subject}</h4>
                <span className="message-date">{msg.date}</span>
              </div>
              <p className="message-sender">From: {msg.sender}</p>
              <p className="message-text">{msg.message}</p>
              <span
                // Use consistent class names based on status
                className={`status-tag ${
                  msg.status === "Unread" ? "status-unread" : "status-read"
                }`}
              >
                {msg.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Inbox;

// Add this CSS rule to Inbox.css to indicate clickability:
/*
.message-card.clickable {
  cursor: pointer;
}

.loading {
    text-align: center;
    padding: 30px;
    color: #555;
}
*/