import Application from "../models/Application.js";

import Job from "../models/Job.js";

import SavedJob from "../models/SavedJob.js";

import Notification from "../models/Notification.js";

import { sendNotification } from "../socket/socketServer.js";

import { io } from "../server.js";

export const applyJob = async (req, res) => {
  try {
    const { coverLetter, resumeUrl } = req.body;

    const job = await Job.findById(req.params.jobId);

    const notification =
      await Notification.create({
        sender: req.user._id,
        receiver: job.recruiter,
        title: "New Job Application",
        message: `${req.user.name} applied for ${job.title}`,
        type: "APPLICATION"
      });

    sendNotification(
      io,
      job.recruiter.toString(),
      notification
    );

    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    const alreadyApplied = await Application.findOne({
      candidate: req.user._id,
      job: req.params.jobId
    });

    if (alreadyApplied) {
      return res.status(400).json({
        message: "Already applied"
      });
    }

    const application = await Application.create({
      candidate: req.user._id,
      recruiter: job.recruiter,
      job: job._id,
      coverLetter,
      resumeUrl
    });

    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const getCandidateApplications = async (
  req,
  res
) => {
  try {
    const applications = await Application.find({
      candidate: req.user._id
    })
      .populate("job")
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const getJobApplicants = async (
  req,
  res
) => {
  try {
    const applications = await Application.find({
      job: req.params.jobId
    })
      .populate("candidate", "name email")
      .populate("job");

    res.json(applications);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const updateApplicationStatus = async (
  req,
  res
) => {
  try {
    const application = await Application.findById(
      req.params.id
    );

    const notification =
      await Notification.create({
        sender: req.user._id,
        receiver: application.candidate,
        title: "Application Status Updated",
        message: `Your application status changed to ${application.status}`,
        type: "STATUS"
      });

    sendNotification(
      io,
      application.candidate.toString(),
      notification
    );

    if (!application) {
      return res.status(404).json({
        message: "Application not found"
      });
    }

    application.status = req.body.status;

    await application.save();

    res.json(application);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const saveJob = async (req, res) => {
  try {
    const exists = await SavedJob.findOne({
      user: req.user._id,
      job: req.params.jobId
    });

    if (exists) {
      return res.status(400).json({
        message: "Already saved"
      });
    }

    const saved = await SavedJob.create({
      user: req.user._id,
      job: req.params.jobId
    });

    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const getSavedJobs = async (req, res) => {
  try {
    const jobs = await SavedJob.find({
      user: req.user._id
    }).populate("job");

    res.json(jobs);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};