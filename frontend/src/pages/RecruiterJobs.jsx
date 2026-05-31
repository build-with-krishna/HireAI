import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import {
  getRecruiterJobs,
  deleteJob
} from "../features/jobs/jobSlice";

import JobCard from "../components/JobCard";

import Navbar from "../components/Navbar";

import { Link } from "react-router-dom";

const RecruiterJobs = () => {
  const dispatch = useDispatch();

  const { jobs } = useSelector((state) => state.jobs);

  useEffect(() => {
    dispatch(getRecruiterJobs());
  }, [dispatch]);

  const deleteHandler = (id) => {
    dispatch(deleteJob(id));
  };

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto mt-10">
        <div className="flex justify-between mb-6">
          <h1 className="text-3xl font-bold">
            My Jobs
          </h1>

          <Link
            to="/recruiter/create-job"
            className="bg-blue-600 text-white px-5 py-3 rounded"
          >
            Create Job
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {jobs.map((job) => (
            <JobCard
              key={job._id}
              job={job}
              onDelete={deleteHandler}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default RecruiterJobs;