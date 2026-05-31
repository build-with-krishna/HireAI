import Job from "../models/Job.js";

export const createJob = async (req, res) => {
  try {
    const {
      title,
      company,
      location,
      salary,
      jobType,
      experience,
      skills,
      description
    } = req.body;

    const job = await Job.create({
      recruiter: req.user._id,
      title,
      company,
      location,
      salary,
      jobType,
      experience,
      skills,
      description
    });

    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const getRecruiterJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      recruiter: req.user._id
    }).sort({ createdAt: -1 });

    res.json(jobs);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const getAllJobs = async (req, res) => {
  try {
    const keyword = req.query.keyword
      ? {
          title: {
            $regex: req.query.keyword,
            $options: "i"
          }
        }
      : {};

    const location = req.query.location
      ? {
          location: {
            $regex: req.query.location,
            $options: "i"
          }
        }
      : {};

    const jobs = await Job.find({
      ...keyword,
      ...location
    }).populate("recruiter", "name email");

    res.json(jobs);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const getSingleJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    res.json(job);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    if (job.recruiter.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "Unauthorized"
      });
    }

    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true
      }
    );

    res.json(updatedJob);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    if (job.recruiter.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "Unauthorized"
      });
    }

    await job.deleteOne();

    res.json({
      message: "Job deleted"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};