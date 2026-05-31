import Job from "../models/Job.js";

import Application from "../models/Application.js";

import Resume from "../models/Resume.js";

import SavedJob from "../models/SavedJob.js";

export const recruiterAnalytics = async (
  req,
  res
) => {
  try {
    const recruiterJobs = await Job.find({
      recruiter: req.user._id
    });

    const recruiterJobIds = recruiterJobs.map(
      (job) => job._id
    );

    const totalJobs = recruiterJobs.length;

    const totalApplications =
      await Application.countDocuments({
        recruiter: req.user._id
      });

    const shortlistedCandidates =
      await Application.countDocuments({
        recruiter: req.user._id,
        status: "Shortlisted"
      });

    const hiredCandidates =
      await Application.countDocuments({
        recruiter: req.user._id,
        status: "Hired"
      });

    const applicationsPerJob =
      await Application.aggregate([
        {
          $match: {
            recruiter: req.user._id
          }
        },

        {
          $group: {
            _id: "$job",
            totalApplications: {
              $sum: 1
            }
          }
        }
      ]);

    const monthlyApplications =
      await Application.aggregate([
        {
          $match: {
            recruiter: req.user._id
          }
        },

        {
          $group: {
            _id: {
              month: {
                $month: "$createdAt"
              }
            },

            total: {
              $sum: 1
            }
          }
        },

        {
          $sort: {
            "_id.month": 1
          }
        }
      ]);

    res.json({
      totalJobs,
      totalApplications,
      shortlistedCandidates,
      hiredCandidates,
      applicationsPerJob,
      monthlyApplications
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const candidateAnalytics = async (
  req,
  res
) => {
  try {
    const totalApplications =
      await Application.countDocuments({
        candidate: req.user._id
      });

    const savedJobs =
      await SavedJob.countDocuments({
        user: req.user._id
      });

    const applications =
      await Application.find({
        candidate: req.user._id
      });

    const statusBreakdown = {};

    applications.forEach((app) => {
      statusBreakdown[app.status] =
        (statusBreakdown[app.status] || 0) + 1;
    });

    const resume = await Resume.findOne({
      user: req.user._id
    });

    const atsScore = resume
      ? resume.atsScore
      : 0;

    res.json({
      totalApplications,
      savedJobs,
      atsScore,
      statusBreakdown
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};