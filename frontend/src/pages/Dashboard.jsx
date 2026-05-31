import Navbar from "../components/Navbar";

import { Link } from "react-router-dom";

const Dashboard = () => {
  const user = JSON.parse(
    localStorage.getItem("userInfo")
  );

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto mt-10">
        <h1 className="text-4xl font-bold">
          Welcome {user.name}
        </h1>

        <p className="mt-3 text-xl">
          Role: {user.role}
        </p>

        {user.role === "recruiter" && (
          <div className="flex gap-4 mt-8">
            <Link
              to="/recruiter/jobs"
              className="bg-blue-600 text-white px-6 py-3 rounded"
            >
              Manage Jobs
            </Link>
            <Link
              to="/recruiter/analytics"
              className="bg-purple-600 text-white px-6 py-3 rounded"
            >
              Analytics
            </Link>
          </div>
        )}

        {user.role === "candidate" && (
          <div className="flex gap-4 mt-8">
            <Link
              to="/candidate/upload-resume"
              className="bg-purple-600 text-white px-6 py-3 rounded"
            >
              Upload Resume
            </Link>
            <Link
              to="/candidate/analytics"
              className="bg-orange-600 text-white px-6 py-3 rounded"
            >
              Analytics
            </Link>
            <Link
              to="/candidate/dashboard"
              className="bg-green-600 text-white px-6 py-3 rounded"
            >
              My Applications
            </Link>

            <Link
              to="/candidate/saved-jobs"
              className="bg-blue-600 text-white px-6 py-3 rounded"
            >
              Saved Jobs
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default Dashboard;