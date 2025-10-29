// ===============================================
// Auto Database Seeder for Smart Submissions
// ===============================================
const Candidate = require("../models/Candidate");
const Position = require("../models/Position");
const Submission = require("../models/Submission");
const Message = require("../models/Message");
const PurchaseOrder = require("../models/PurchaseOrder");
const Interview = require("../models/Interview");
const Onboarding = require("../models/Onboarding");

module.exports = async function seedDatabase() {
  try {
    console.log("🧹 Clearing old sample data...");
    await Promise.all([
      Candidate.deleteMany({}),
      Position.deleteMany({}),
      Submission.deleteMany({}),
      Message.deleteMany({}),
      PurchaseOrder.deleteMany({}),
      Interview.deleteMany({}),
      Onboarding.deleteMany({}),
    ]);

    console.log("🌱 Inserting fresh sample data...");

    // --- Sample Positions ---
    const positions = await Position.insertMany([
      { title: "Frontend Developer", department: "Engineering", project: "Website Revamp" },
      { title: "Backend Developer", department: "Engineering", project: "API Development" },
      { title: "Project Manager", department: "Operations", project: "HRMS Upgrade" },
    ]);

    // --- Sample Candidates ---
    const candidates = await Candidate.insertMany([
      {
        name: "Sasi Kumar",
        email: "sasi@example.com",
        phone: "9876543210",
        skills: ["React", "JavaScript"],
        positionApplied: positions[0]._id,
        status: "Applied", // ✅ must match enum values
      },
      {
        name: "Anita Reddy",
        email: "anita@example.com",
        phone: "9123456780",
        skills: ["Node.js", "MongoDB"],
        positionApplied: positions[1]._id,
        status: "Shortlisted", // ✅ lowercase
      },
    ]);

    // --- Sample Submissions ---
    await Submission.insertMany([
      { candidate: candidates[0]._id, position: positions[0]._id, status: "submitted" },
      { candidate: candidates[1]._id, position: positions[1]._id, status: "shortlisted" },
    ]);

    // --- Sample Messages ---
    await Message.insertMany([
      { subject: "Interview Scheduled", message: "Interview set for tomorrow", from: "hr@example.com", to: "sasi@example.com" },
      { subject: "Reminder", message: "Please confirm your slot", from: "hr@example.com", to: "anita@example.com" },
    ]);

    // --- Sample Purchase Orders ---
    await PurchaseOrder.insertMany([
      { candidate: candidates[0]._id, position: positions[0]._id, amount: 50000, status: "Approved" },
      { candidate: candidates[1]._id, position: positions[1]._id, amount: 30000, status: "Pending" },
    ]);

    // --- Sample Interviews ---
    await Interview.insertMany([
      { candidate: candidates[0]._id, position: positions[0]._id, date: new Date(), type: "Technical", status: "Completed" },
      { candidate: candidates[1]._id, position: positions[1]._id, date: new Date(), type: "HR", status: "Scheduled" },
    ]);

    // --- Sample Onboarding ---
    await Onboarding.insertMany([
      { candidate: candidates[0]._id, status: "in_progress", tasks: [{ name: "Documents", done: true }] },
      { candidate: candidates[1]._id, status: "pending", tasks: [{ name: "System Access", done: false }] },
    ]);

    console.log("✅ Database seeded with sample data successfully");
  } catch (error) {
    console.error("❌ Error seeding data:", error.message);
  }
};
