const express = require("express");
const router = express.Router();
const Candidate = require("../models/Candidate");

// ==============================================
// @route   POST /api/candidates
// @desc    Add a new candidate
// @access  Public (or use middleware like protect if needed)
// ==============================================
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, positionApplied, resumeUrl, experience, skills } = req.body;

    const existingCandidate = await Candidate.findOne({ email });
    if (existingCandidate) {
      return res.status(400).json({ message: "Candidate with this email already exists" });
    }

    const candidate = new Candidate({
      name,
      email,
      phone,
      positionApplied,
      resumeUrl,
      experience,
      skills,
    });

    const savedCandidate = await candidate.save();
    res.status(201).json(savedCandidate);
  } catch (error) {
    console.error("Error adding candidate:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ==============================================
// @route   GET /api/candidates
// @desc    Get all candidates
// ==============================================
router.get("/", async (req, res) => {
  try {
    const candidates = await Candidate.find().sort({ createdAt: -1 });
    res.status(200).json(candidates);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch candidates", error: error.message });
  }
});

// ==============================================
// @route   GET /api/candidates/:id
// @desc    Get candidate by ID
// ==============================================
router.get("/:id", async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id);
    if (!candidate) {
      return res.status(404).json({ message: "Candidate not found" });
    }
    res.status(200).json(candidate);
  } catch (error) {
    res.status(500).json({ message: "Error fetching candidate", error: error.message });
  }
});

// ==============================================
// @route   PUT /api/candidates/:id
// @desc    Update candidate
// ==============================================
router.put("/:id", async (req, res) => {
  try {
    const updatedCandidate = await Candidate.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedCandidate) {
      return res.status(404).json({ message: "Candidate not found" });
    }
    res.status(200).json(updatedCandidate);
  } catch (error) {
    res.status(400).json({ message: "Error updating candidate", error: error.message });
  }
});

// ==============================================
// @route   DELETE /api/candidates/:id
// @desc    Delete candidate
// ==============================================
router.delete("/:id", async (req, res) => {
  try {
    const deletedCandidate = await Candidate.findByIdAndDelete(req.params.id);
    if (!deletedCandidate) {
      return res.status(404).json({ message: "Candidate not found" });
    }
    res.status(200).json({ message: "Candidate deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting candidate", error: error.message });
  }
});

module.exports = router;
