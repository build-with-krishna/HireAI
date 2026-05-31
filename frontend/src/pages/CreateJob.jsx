import { useState } from "react";

import { useDispatch } from "react-redux";

import { createJob } from "../features/jobs/jobSlice";

import { useNavigate } from "react-router-dom";

const CreateJob = () => {
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    jobType: "Full-Time",
    experience: "",
    skills: "",
    description: ""
  });

  const submitHandler = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      skills: formData.skills.split(",")
    };

    await dispatch(createJob(payload));

    navigate("/recruiter/jobs");
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded shadow mt-10">
      <h1 className="text-3xl font-bold mb-6">
        Create Job
      </h1>

      <form onSubmit={submitHandler}>
        <div className="grid grid-cols-2 gap-4">
          <input
            placeholder="Job Title"
            className="border p-3 rounded"
            onChange={(e) =>
              setFormData({
                ...formData,
                title: e.target.value
              })
            }
          />

          <input
            placeholder="Company"
            className="border p-3 rounded"
            onChange={(e) =>
              setFormData({
                ...formData,
                company: e.target.value
              })
            }
          />

          <input
            placeholder="Location"
            className="border p-3 rounded"
            onChange={(e) =>
              setFormData({
                ...formData,
                location: e.target.value
              })
            }
          />

          <input
            placeholder="Salary"
            className="border p-3 rounded"
            onChange={(e) =>
              setFormData({
                ...formData,
                salary: e.target.value
              })
            }
          />

          <input
            placeholder="Experience"
            className="border p-3 rounded"
            onChange={(e) =>
              setFormData({
                ...formData,
                experience: e.target.value
              })
            }
          />

          <select
            className="border p-3 rounded"
            onChange={(e) =>
              setFormData({
                ...formData,
                jobType: e.target.value
              })
            }
          >
            <option>Full-Time</option>
            <option>Part-Time</option>
            <option>Remote</option>
            <option>Internship</option>
          </select>
        </div>

        <input
          placeholder="Skills (React, Node, MongoDB)"
          className="border p-3 rounded w-full mt-4"
          onChange={(e) =>
            setFormData({
              ...formData,
              skills: e.target.value
            })
          }
        />

        <textarea
          placeholder="Description"
          rows="5"
          className="border p-3 rounded w-full mt-4"
          onChange={(e) =>
            setFormData({
              ...formData,
              description: e.target.value
            })
          }
        />

        <button className="bg-blue-600 text-white px-6 py-3 rounded mt-6">
          Create Job
        </button>
      </form>
    </div>
  );
};

export default CreateJob;