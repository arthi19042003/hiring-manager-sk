import React, { useState, useEffect } from "react";
// Removed axios import as we are using static data for this example
// import axios from "../api/axios";
import "./Onboarding.css"; // Ensure this CSS file exists and has the correct styles

const Onboarding = () => {
  // Initialize state with the sample data
  const [onboardingList, setOnboardingList] = useState([
    {
      _id: "671f1a2b3c4d5e6f7a8b9c01", // Using _id like MongoDB
      candidate: { _id: "671e62a4d9e03f5b8f7925c5", name: "Bob Smith" }, // Example populated structure
      position: { _id: "671e62a4d9e03f5b8f7925c3", title: "Backend Developer" }, // Example populated structure
      startDate: "2025-11-15T00:00:00Z",
      documentsCompleted: false,
      status: "Pending Documents",
      tasks: [
        { name: "Submit Identification Proof", done: false, dueDate: "2025-11-10T00:00:00Z" },
        { name: "Complete Background Check Form", done: false, dueDate: "2025-11-10T00:00:00Z" },
        { name: "IT Setup Request", done: false },
        { name: "Welcome Kit Dispatch", done: false }
      ],
      mentor: "Priya Nair",
      department: "Technology",
      notes: "Background check initiated.",
      createdAt: "2025-10-28T10:00:00Z",
      updatedAt: "2025-10-28T11:30:00Z"
    },
    {
      _id: "671f1a2b3c4d5e6f7a8b9c02",
      candidate: { _id: "671e62a4d9e03f5b8f7925c4", name: "Alice Doe" },
      position: { _id: "671e62a4d9e03f5b8f7925c2", title: "Frontend Developer" },
      startDate: "2025-12-01T00:00:00Z",
      documentsCompleted: true,
      status: "In Progress",
      tasks: [
        { name: "Submit Identification Proof", done: true },
        { name: "Complete Background Check Form", done: true },
        { name: "IT Setup Request", done: true },
        { name: "Attend HR Induction", done: false, dueDate: "2025-12-02T00:00:00Z" },
        { name: "Team Introduction Meeting", done: false, dueDate: "2025-12-01T00:00:00Z" }
      ],
      mentor: "John Smith",
      department: "Engineering",
      notes: "Laptop assigned. HR induction scheduled.",
      createdAt: "2025-11-05T09:00:00Z",
      updatedAt: "2025-11-20T16:45:00Z"
    },
     {
      _id: "671f1a2b3c4d5e6f7a8b9c03", // Example ObjectId
      candidate: { _id: "671f1a2b3c4d5e6f7a8b9c10", name: "Charlie Brown"}, // Link to a hypothetical new Candidate
      position: { _id: "671e62a4d9e03f5b8f7925c2", title: "Frontend Developer"}, // Link to Frontend Developer
      startDate: "2026-01-10T00:00:00Z",
      documentsCompleted: false,
      status: "Initiated",
      tasks: [], // No tasks added yet
      mentor: null, // Mentor not assigned yet
      department: "Engineering",
      notes: "Offer accepted. Awaiting document submission.",
      createdAt: "2025-12-15T14:20:00Z",
      updatedAt: "2025-12-15T14:20:00Z"
    }
  ]);
  const [loading, setLoading] = useState(false); // Set initial loading to false as data is static
  const [error, setError] = useState('');

  // Removed useEffect fetching data as we are using static samples now
  // useEffect(() => {
  //   const fetchOnboardingData = async () => {
  //     setLoading(true);
  //     setError('');
  //     try {
  //       const response = await axios.get("/onboarding");
  //       setOnboardingList(response.data);
  //     } catch (err) {
  //       console.error("Error fetching onboarding data:", err);
  //       setError("Failed to load onboarding data. Please try again later.");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  //   fetchOnboardingData();
  // }, []);

  // --- Helper function to format date ---
  const formatDate = (dateString) => {
     if (!dateString) return 'N/A';
     try {
       return new Date(dateString).toLocaleDateString("en-GB", { // Use en-GB for DD Mon YYYY
         day: "2-digit",
         month: "short",
         year: "numeric",
       });
     } catch (e) {
       console.error("Invalid date:", dateString, e);
       return 'Invalid Date';
     }
  };

   // --- Helper function to get status class ---
  const getStatusClass = (status) => {
    if (!status) return 'pending'; // Default class
    const lowerStatus = status.toLowerCase();
    if (lowerStatus.includes("progress")) return 'progress';
    if (lowerStatus.includes("completed")) return 'completed';
    if (lowerStatus.includes("pending")) return 'pending';
    if (lowerStatus.includes("initiated")) return 'initiated'; // Add class for initiated
    return 'pending'; // Default for unknown statuses
  };


  // --- Loading and Error States ---
  if (loading) {
    return <div className="onboarding-container"><p className="loading">Loading onboarding data...</p></div>;
  }

  if (error) {
     return <div className="onboarding-container"><p className="error">{error}</p></div>;
  }

  return (
    <div className="onboarding-container">
      <h2>Onboarding Candidates</h2>
      <p className="subtitle">
        Track the onboarding process of newly hired candidates
      </p>

      {onboardingList.length === 0 ? (
        <p className="empty">No candidates currently in onboarding.</p>
      ) : (
        <div className="onboarding-grid">
          {onboardingList.map((entry) => (
            <div key={entry._id} className="onboarding-card">
              <div className="card-header">
                {/* Access candidate name - check if candidate object exists */}
                <h3>{entry.candidate?.name || 'Unknown Candidate'}</h3>
                <span className={`status ${getStatusClass(entry.status)}`}>
                  {entry.status || 'Unknown'}
                </span>
              </div>
              {/* Access position title - check if position object exists */}
              <p><strong>Position:</strong> {entry.position?.title || 'N/A'}</p>
              <p><strong>Department:</strong> {entry.department || 'N/A'}</p>
              <p><strong>Start Date:</strong> {formatDate(entry.startDate)}</p>
              <p><strong>Mentor:</strong> {entry.mentor || 'Not Assigned'}</p>
              <p><strong>Documents Completed:</strong> {entry.documentsCompleted ? 'Yes' : 'No'}</p>
              {entry.notes && <p><strong>Notes:</strong> {entry.notes}</p>}
              {/* Optionally display tasks */}
              {entry.tasks && entry.tasks.length > 0 && (
                <div>
                  <strong>Tasks:</strong>
                  <ul>
                    {entry.tasks.map((task, index) => (
                      <li key={index} style={{ textDecoration: task.done ? 'line-through' : 'none' }}>
                        {task.name} {task.dueDate ? `(Due: ${formatDate(task.dueDate)})` : ''}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Onboarding;

