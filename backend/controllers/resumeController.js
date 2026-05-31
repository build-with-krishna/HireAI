import fs from "fs";

import pdfParse from "pdf-parse-debugging-disabled";

import Resume from "../models/Resume.js";

import extractSkills from "../utils/extractSkills.js";

import calculateATS from "../utils/atsEngine.js";

import Job from "../models/Job.js";

export const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded"
      });
    }

    const dataBuffer = fs.readFileSync(req.file.path);

    const pdfData = await pdfParse(dataBuffer);

    const extractedText = pdfData.text;

    const extractedSkills =
      extractSkills(extractedText);

    const resume = await Resume.create({
      user: req.user._id,
      resumeFile: req.file.path,
      extractedText,
      extractedSkills
    });

    res.status(201).json(resume);
  } catch (error) {

  console.log("===============");
  console.log(error);
  console.log("===============");

  res.status(500).json({
    success: false,
    message: error.message
  });
}
};

export const getMyResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({
      user: req.user._id
    });

    res.json(resume);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const analyzeResumeForJob = async (
  req,
  res
) => {
  try {
    const resume = await Resume.findOne({
      user: req.user._id
    });

    const job = await Job.findById(req.params.jobId);

    if (!resume || !job) {
      return res.status(404).json({
        message: "Resume or Job not found"
      });
    }

    const atsResult = calculateATS(
      resume.extractedSkills,
      job.skills
    );

    resume.atsScore = atsResult.score;

    resume.missingSkills =
      atsResult.missingSkills;

    await resume.save();

    res.json({
      atsScore: atsResult.score,
      matchedSkills:
        atsResult.matchedSkills,
      missingSkills:
        atsResult.missingSkills
    });
  } catch (error) {

  console.log("UPLOAD ERROR:", error);

  res.status(500).json({
    success: false,
    message: error.message,
    stack: error.stack
  });
}
};