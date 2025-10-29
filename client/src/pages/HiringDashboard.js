import React from "react";
import { useNavigate } from "react-router-dom";
// Assuming you have combined the CSS into HiringDashboard.css
import "./HiringDashboard.css"; // Make sure this CSS file exists and has the correct styles

const HiringDashboard = () => {
  const navigate = useNavigate();

  // Removed the "Hiring Dashboard" card object from this array
  const cards = [
    {
      title: "Profile",
      description: "Manage your personal and professional information",
      buttonText: "Edit Profile",
      path: "/profile",
    },
    {
      title: "Resume",
      description: "Upload and manage candidate resumes",
      buttonText: "Manage Resumes",
      path: "/resume",
    },
    // The Hiring Dashboard card itself was removed as requested.
    {
      title: "Inbox",
      description: "Track interview updates, candidate status, and notifications",
      buttonText: "Open Inbox",
      path: "/inbox",
    },
    {
      title: "Open Positions",
      description: "View positions by project, department, or skills",
      buttonText: "Manage Positions",
      path: "/positions",
    },
    {
      title: "Candidates",
      description: "Review, shortlist, or reject candidate profiles",
      buttonText: "Manage Candidates",
      path: "/candidates",
    },
    {
      title: "Interviews",
      description: "Schedule phone screens or onsite interviews",
      buttonText: "Manage Interviews",
      path: "/interviews",
    },
    {
      title: "Onboarding",
      description: "Start and monitor the onboarding process",
      buttonText: "Start Onboarding",
      path: "/onboarding",
    },
    {
      title: "Purchase Orders",
      description: "Generate or forward to internal recruiting team",
      buttonText: "Generate PO",
      path: "/purchase-orders", // Corrected path
    },
  ];

  return (
    // Ensure the outer div class matches your CSS
    <div className="dashboard-wrapper"> {/* Changed from dashboard-container if CSS uses this */}
      <header className="dashboard-header"> {/* Added a class for potential styling */}
        <h1>Welcome, Hiring Manager</h1>
        <p>Manage all your recruiting activities from one place.</p>
      </header>

      <div className="dashboard-grid">
        {cards.map((card, index) => (
          // Ensure class names here match your CSS (.dashboard-card)
          <div key={index} className="dashboard-card">
            <h3>{card.title}</h3>
            <p>{card.description}</p>
            <button
              // Ensure class names here match your CSS (.dashboard-button)
              className="dashboard-button"
              onClick={() => navigate(card.path)}
            >
              {card.buttonText}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HiringDashboard;