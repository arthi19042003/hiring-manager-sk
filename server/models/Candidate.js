const mongoose = require("mongoose");

const candidateSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    positionApplied: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Position",
      required: true,
    },
    resume: { type: String },
    status: {
      type: String,
      enum: [
        "Applied",
        "Shortlisted",
        "Pending",
        "Interviewed",
        "Selected",
        "Rejected",
      ],
      default: "Applied",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Candidate", candidateSchema);
