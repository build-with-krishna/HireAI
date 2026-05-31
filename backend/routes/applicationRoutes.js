import express from "express";

import protect from "../middleware/authMiddleware.js";

import roleMiddleware from "../middleware/roleMiddleware.js";

import {
  applyJob,
  getCandidateApplications,
  getJobApplicants,
  updateApplicationStatus,
  saveJob,
  getSavedJobs
} from "../controllers/applicationController.js";

import { validateApplication } from "../validators/applicationValidator.js";

const router = express.Router();

router.post(
  "/apply/:jobId",
  protect,
  roleMiddleware("candidate"),
  validateApplication,
  applyJob
);

router.get(
  "/candidate",
  protect,
  roleMiddleware("candidate"),
  getCandidateApplications
);

router.get(
  "/saved",
  protect,
  roleMiddleware("candidate"),
  getSavedJobs
);

router.post(
  "/save/:jobId",
  protect,
  roleMiddleware("candidate"),
  saveJob
);

router.get(
  "/applicants/:jobId",
  protect,
  roleMiddleware("recruiter"),
  getJobApplicants
);

router.put(
  "/status/:id",
  protect,
  roleMiddleware("recruiter"),
  updateApplicationStatus
);

export default router;