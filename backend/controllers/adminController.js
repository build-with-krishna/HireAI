import User from "../models/User.js";

import Job from "../models/Job.js";

import Application from "../models/Application.js";

export const getDashboardStats =
  async (req, res) => {
    try {
      const totalUsers =
        await User.countDocuments();

      const totalRecruiters =
        await User.countDocuments({
          role: "recruiter"
        });

      const totalCandidates =
        await User.countDocuments({
          role: "candidate"
        });

      const totalJobs =
        await Job.countDocuments();

      const totalApplications =
        await Application.countDocuments();

      const recentUsers =
        await User.find()
          .sort({ createdAt: -1 })
          .limit(5);

      res.json({
        totalUsers,
        totalRecruiters,
        totalCandidates,
        totalJobs,
        totalApplications,
        recentUsers
      });
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };

export const getAllUsers = async (
  req,
  res
) => {
  try {
    const users = await User.find().sort({
      createdAt: -1
    });

    res.json(users);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const blockUser = async (
  req,
  res
) => {
  try {
    const user = await User.findById(
      req.params.id
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    user.isBlocked = true;

    await user.save();

    res.json({
      message: "User blocked"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const unblockUser = async (
  req,
  res
) => {
  try {
    const user = await User.findById(
      req.params.id
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    user.isBlocked = false;

    await user.save();

    res.json({
      message: "User unblocked"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const deleteUser = async (
  req,
  res
) => {
  try {
    const user = await User.findById(
      req.params.id
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    await user.deleteOne();

    res.json({
      message: "User deleted"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};