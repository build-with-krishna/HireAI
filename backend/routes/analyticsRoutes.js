import express from "express";

import protect from "../middleware/authMiddleware.js";

import roleMiddleware from "../middleware/roleMiddleware.js";

import {
  recruiterAnalytics,
  candidateAnalytics
} from "../controllers/analyticsController.js";

const router = express.Router();

router.get(
  "/recruiter",
  protect,
  roleMiddleware("recruiter"),
  recruiterAnalytics
);

router.get(
  "/candidate",
  protect,
  roleMiddleware("candidate"),
  candidateAnalytics
);

export default router;