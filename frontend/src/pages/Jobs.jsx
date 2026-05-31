import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import { getAllJobs } from "../features/jobs/jobSlice";

import JobCard from "../components/JobCard";

import Navbar from "../components/Navbar";

const Jobs = () => {
  const dispatch = useDispatch();

  const { jobs } = useSelector((state) => state.jobs);

  useEffect(() => {
    dispatch(getAllJobs());
  }, [dispatch]);

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto mt-10">
        <h1 className="text-4xl font-bold mb-8">
          Available Jobs
        </h1>

        <div className="grid md:grid-cols-2 gap-5">
          {jobs.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Jobs;