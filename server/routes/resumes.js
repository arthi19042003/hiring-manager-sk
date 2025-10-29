// server/routes/resumes.js
const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Resume = require("../models/Resume");
const { protect } = require("../middleware/authMiddleware");

// --- Multer Upload Directory ---
const uploadsDir = path.join(__dirname, "..", "uploads", "resumes");
fs.mkdirSync(uploadsDir, { recursive: true });

// --- Multer Storage Configuration ---
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix =
      req.user._id +
      "-" +
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

// --- File Type Filter ---
const fileFilter = (req, file, cb) => {
  const allowedTypes = /pdf|doc|docx/;
  const mimetype = allowedTypes.test(file.mimetype);
  const extname = allowedTypes.test(
    path.extname(file.originalname).toLowerCase()
  );

  if (mimetype && extname) {
    cb(null, true);
  } else {
    cb(
      new Error("Invalid file type. Only PDF, DOC, and DOCX files are allowed."),
      false
    );
  }
};

// --- Initialize Multer ---
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter,
}).single("resume");

// ================================
// POST — Upload Resume (Protected)
// ================================
router.post("/upload", protect, (req, res) => {
  upload(req, res, async function (err) {
    if (err instanceof multer.MulterError) {
      console.error("Multer Error:", err.message);
      return res.status(400).json({ message: err.message });
    } else if (err) {
      console.error("Upload Error:", err.message);
      return res.status(400).json({ message: err.message });
    }

    if (!req.file) {
      return res.status(400).json({ message: "No resume file provided." });
    }

    try {
      // Deactivate any existing active resumes
      await Resume.updateMany(
        { user: req.user._id, isActive: true },
        { $set: { isActive: false } }
      );

      // Save new resume record
      const newResume = new Resume({
        user: req.user._id,
        title: req.body.title || req.file.originalname,
        fileName: req.file.originalname,
        filePath: `/uploads/resumes/${req.file.filename}`,
        fileSize: req.file.size,
        fileType: req.file.mimetype,
        isActive: true,
      });

      const savedResume = await newResume.save();
      res.status(201).json(savedResume);
    } catch (dbError) {
      console.error("Database Error saving resume:", dbError.message);
      fs.unlink(req.file.path, (unlinkErr) => {
        if (unlinkErr)
          console.error(
            "Error deleting uploaded file after DB error:",
            unlinkErr
          );
      });
      res.status(500).json({ message: "Server error saving resume data" });
    }
  });
});

// ================================
// GET — All Resumes for User
// ================================
router.get("/", protect, async (req, res) => {
  try {
    const resumes = await Resume.find({ user: req.user._id }).sort({
      uploadedAt: -1,
    });
    res.json(resumes);
  } catch (error) {
    console.error("Error fetching resumes:", error.message);
    res.status(500).json({ message: "Server error fetching resumes" });
  }
});

// ================================
// GET — Active Resume for User
// ================================
router.get("/active", protect, async (req, res) => {
  try {
    const activeResume = await Resume.findOne({
      user: req.user._id,
      isActive: true,
    });
    if (!activeResume) {
      return res.status(404).json({ message: "No active resume found." });
    }
    res.json(activeResume);
  } catch (error) {
    console.error("Error fetching active resume:", error.message);
    res.status(500).json({ message: "Server error fetching active resume" });
  }
});

// ================================
// GET — Download Resume by ID
// ================================
router.get("/download/:id", protect, async (req, res) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!resume) {
      return res
        .status(404)
        .json({ message: "Resume not found or not owned by user." });
    }

    const filePath = path.join(__dirname, "..", resume.filePath);
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: "File not found on server." });
    }

    res.download(filePath, resume.fileName);
  } catch (error) {
    console.error("Error downloading resume:", error.message);
    res.status(500).json({ message: "Server error downloading resume" });
  }
});

// ================================
// PUT — Set Active Resume
// ================================
router.put("/active/:id", protect, async (req, res) => {
  try {
    const resumeId = req.params.id;
    const userId = req.user._id;

    const resumeToActivate = await Resume.findOne({
      _id: resumeId,
      user: userId,
    });

    if (!resumeToActivate) {
      return res
        .status(404)
        .json({ message: "Resume not found or not owned by user." });
    }

    await Resume.updateMany(
      { user: userId, _id: { $ne: resumeId }, isActive: true },
      { $set: { isActive: false } }
    );

    if (!resumeToActivate.isActive) {
      resumeToActivate.isActive = true;
      await resumeToActivate.save();
    }

    res.json({ message: "Resume set as active successfully." });
  } catch (error) {
    console.error("Error setting active resume:", error.message);
    res.status(500).json({ message: "Server error setting active resume" });
  }
});

// ================================
// DELETE — Remove Resume
// ================================
router.delete("/:id", protect, async (req, res) => {
  try {
    const resumeId = req.params.id;
    const userId = req.user._id;

    const resumeToDelete = await Resume.findOneAndDelete({
      _id: resumeId,
      user: userId,
    });

    if (!resumeToDelete) {
      return res
        .status(404)
        .json({ message: "Resume not found or not owned by user." });
    }

    const filePath = path.join(__dirname, "..", resumeToDelete.filePath);
    fs.unlink(filePath, (err) => {
      if (err) {
        console.error(`Error deleting file ${filePath}:`, err);
      }
    });

    res.json({ message: "Resume deleted successfully." });
  } catch (error) {
    console.error("Error deleting resume:", error.message);
    res.status(500).json({ message: "Server error deleting resume" });
  }
});

module.exports = router;
