import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Jobs from "../pages/Jobs";
import RecruiterJobs from "../pages/RecruiterJobs";
import CreateJob from "../pages/CreateJob";
import JobDetails from "../pages/JobDetails";
import CandidateDashboard from "../pages/CandidateDashboard";
import SavedJobs from "../pages/SavedJobs";
import Applicants from "../pages/Applicants";

import ProtectedRoute from "../components/ProtectedRoute";

import RecruiterRoute from "../components/RecruiterRoute";

import CandidateRoute from "../components/CandidateRoute";

import ResumeUpload from "../pages/ResumeUpload";

import ATSDashboard from "../pages/ATSDashboard";

import RecruiterAnalytics from "../pages/RecruiterAnalytics";

import CandidateAnalytics from "../pages/CandidateAnalytics";

import Notifications from "../pages/Notifications";

import AdminDashboard from "../pages/admin/AdminDashboard";

import ManageUsers from "../pages/admin/ManageUsers";

import AdminRoute from "../components/AdminRoute";

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Jobs />} />

        <Route path="/jobs" element={<Jobs />} />

        <Route
          path="/jobs/:id"
          element={
            <CandidateRoute>
              <JobDetails />
            </CandidateRoute>
          }
        />

        <Route path="/login" element={<Login />} />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/candidate/dashboard"
          element={
            <CandidateRoute>
              <CandidateDashboard />
            </CandidateRoute>
          }
        />

        <Route
          path="/candidate/saved-jobs"
          element={
            <CandidateRoute>
              <SavedJobs />
            </CandidateRoute>
          }
        />

        <Route
          path="/recruiter/jobs"
          element={
            <RecruiterRoute>
              <RecruiterJobs />
            </RecruiterRoute>
          }
        />

        <Route
          path="/recruiter/create-job"
          element={
            <RecruiterRoute>
              <CreateJob />
            </RecruiterRoute>
          }
        />

        <Route
          path="/recruiter/applicants/:id"
          element={
            <RecruiterRoute>
              <Applicants />
            </RecruiterRoute>
          }
        />

        <Route
          path="/candidate/upload-resume"
          element={
            <CandidateRoute>
              <ResumeUpload />
            </CandidateRoute>
          }
        />

        <Route
          path="/ats/:id"
          element={
            <CandidateRoute>
              <ATSDashboard />
            </CandidateRoute>
          }
        />
        <Route
          path="/recruiter/analytics"
          element={
            <RecruiterRoute>
              <RecruiterAnalytics />
            </RecruiterRoute>
          }
        />

        <Route
          path="/candidate/analytics"
          element={
            <CandidateRoute>
              <CandidateAnalytics />
            </CandidateRoute>
          }
        />
        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <Notifications />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <AdminRoute>
              <ManageUsers />
            </AdminRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default Router;