import express from "express";

import protect from "../middleware/authMiddleware.js";

import roleMiddleware from "../middleware/roleMiddleware.js";

import upload from "../middleware/uploadMiddleware.js";

import {
  uploadResume,
  getMyResume,
  analyzeResumeForJob
} from "../controllers/resumeController.js";

const router = express.Router();

router.post(
  "/upload",
  protect,
  roleMiddleware("candidate"),
  upload.single("resume"),
  uploadResume
);

router.get(
  "/my-resume",
  protect,
  roleMiddleware("candidate"),
  getMyResume
);

router.get(
  "/analyze/:jobId",
  protect,
  roleMiddleware("candidate"),
  analyzeResumeForJob
);

export default router;