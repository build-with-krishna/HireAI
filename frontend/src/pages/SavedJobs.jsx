import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import { getSavedJobs } from "../features/applications/applicationSlice";

import JobCard from "../components/JobCard";

import Navbar from "../components/Navbar";

const SavedJobs = () => {
  const dispatch = useDispatch();

  const { savedJobs } = useSelector(
    (state) => state.applications
  );

  useEffect(() => {
    dispatch(getSavedJobs());
  }, [dispatch]);

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto mt-10">
        <h1 className="text-4xl font-bold mb-8">
          Saved Jobs
        </h1>

        <div className="grid md:grid-cols-2 gap-5">
          {savedJobs.map((item) => (
            <JobCard key={item._id} job={item.job} />
          ))}
        </div>
      </div>
    </>
  );
};

export default SavedJobs;