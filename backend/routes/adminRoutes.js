import express from "express";

import protect from "../middleware/authMiddleware.js";

import adminMiddleware from "../middleware/adminMiddleware.js";

import {
  getDashboardStats,
  getAllUsers,
  blockUser,
  unblockUser,
  deleteUser
} from "../controllers/adminController.js";

const router = express.Router();

router.get(
  "/dashboard",
  protect,
  adminMiddleware,
  getDashboardStats
);

router.get(
  "/users",
  protect,
  adminMiddleware,
  getAllUsers
);

router.put(
  "/block/:id",
  protect,
  adminMiddleware,
  blockUser
);

router.put(
  "/unblock/:id",
  protect,
  adminMiddleware,
  unblockUser
);

router.delete(
  "/delete/:id",
  protect,
  adminMiddleware,
  deleteUser
);

export default router;