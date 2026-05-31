import { useState } from "react";

import { useDispatch } from "react-redux";

import { applyJob, saveJob } from "../features/applications/applicationSlice";

import { useParams } from "react-router-dom";

import Navbar from "../components/Navbar";

import { Link } from "react-router-dom";

const JobDetails = () => {
  const { id } = useParams();

  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    coverLetter: "",
    resumeUrl: ""
  });

  const applyHandler = async (e) => {
    e.preventDefault();

    await dispatch(
      applyJob({
        jobId: id,
        formData
      })
    );

    alert("Applied Successfully");
  };

  const saveHandler = async () => {
    await dispatch(saveJob(id));

    alert("Job Saved");
  };

  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto mt-10 bg-white p-8 rounded shadow">
        <h1 className="text-4xl font-bold mb-6">
          Apply Job
        </h1>

        <form onSubmit={applyHandler}>
          <textarea
            placeholder="Cover Letter"
            rows="6"
            className="border p-3 rounded w-full"
            onChange={(e) =>
              setFormData({
                ...formData,
                coverLetter: e.target.value
              })
            }
          />

          <input
            type="text"
            placeholder="Resume URL"
            className="border p-3 rounded w-full mt-4"
            onChange={(e) =>
              setFormData({
                ...formData,
                resumeUrl: e.target.value
              })
            }
          />
          <Link
            to={`/ats/${id}`}
            className="bg-purple-600 text-white px-6 py-3 rounded"
          >
            ATS Match
          </Link>
          <div className="flex gap-4 mt-6">
            <button className="bg-blue-600 text-white px-6 py-3 rounded">
              Apply
            </button>

            <button
              type="button"
              onClick={saveHandler}
              className="bg-green-600 text-white px-6 py-3 rounded"
            >
              Save Job
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default JobDetails;