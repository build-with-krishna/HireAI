import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    resumeFile: {
      type: String,
      required: true
    },

    extractedText: {
      type: String
    },

    extractedSkills: {
      type: [String],
      default: []
    },

    atsScore: {
      type: Number,
      default: 0
    },

    missingSkills: {
      type: [String],
      default: []
    }
  },
  {
    timestamps: true
  }
);

const Resume = mongoose.model(
  "Resume",
  resumeSchema
);

export default Resume;