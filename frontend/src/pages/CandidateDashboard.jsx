import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import { getCandidateApplications } from "../features/applications/applicationSlice";

import ApplicationCard from "../components/ApplicationCard";

import Navbar from "../components/Navbar";

const CandidateDashboard = () => {
  const dispatch = useDispatch();

  const { applications } = useSelector(
    (state) => state.applications
  );

  useEffect(() => {
    dispatch(getCandidateApplications());
  }, [dispatch]);

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto mt-10">
        <h1 className="text-4xl font-bold mb-8">
          My Applications
        </h1>

        <div className="grid md:grid-cols-2 gap-5">
          {applications.map((application) => (
            <ApplicationCard
              key={application._id}
              application={application}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default CandidateDashboard;