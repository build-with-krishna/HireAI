import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice";

import jobReducer from "../features/jobs/jobSlice";

import applicationReducer from "../features/applications/applicationSlice";

import resumeReducer from "../features/resume/resumeSlice";

import analyticsReducer from "../features/analytics/analyticsSlice";

import notificationReducer from "../features/notifications/notificationSlice";

import adminReducer from "../features/admin/adminSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    jobs: jobReducer,
    applications: applicationReducer,
    resume: resumeReducer,
    analytics: analyticsReducer,
    notifications: notificationReducer,
    admin: adminReducer
  }
});