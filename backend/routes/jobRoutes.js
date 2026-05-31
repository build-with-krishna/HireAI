import express from "express";

import protect from "../middleware/authMiddleware.js";

import roleMiddleware from "../middleware/roleMiddleware.js";

import {
  createJob,
  getRecruiterJobs,
  getAllJobs,
  getSingleJob,
  updateJob,
  deleteJob
} from "../controllers/jobController.js";

import { validateJob } from "../validators/jobValidator.js";

const router = express.Router();

router.get("/", getAllJobs);

router.get("/:id", getSingleJob);

router.post(
  "/",
  protect,
  roleMiddleware("recruiter"),
  validateJob,
  createJob
);

router.get(
  "/recruiter/my-jobs",
  protect,
  roleMiddleware("recruiter"),
  getRecruiterJobs
);

router.put(
  "/:id",
  protect,
  roleMiddleware("recruiter"),
  updateJob
);

router.delete(
  "/:id",
  protect,
  roleMiddleware("recruiter"),
  deleteJob
);

export default router;