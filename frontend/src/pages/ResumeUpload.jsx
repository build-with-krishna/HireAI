import { useState } from "react";

import { useDispatch } from "react-redux";

import { uploadResume } from "../features/resume/resumeSlice";

import Navbar from "../components/Navbar";

const ResumeUpload = () => {
  const dispatch = useDispatch();

  const [file, setFile] = useState(null);

  const submitHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("resume", file);

    await dispatch(uploadResume(formData));

    alert("Resume Uploaded");
  };

  return (
    <>
      <Navbar />

      <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded shadow">
        <h1 className="text-4xl font-bold mb-8">
          Upload Resume
        </h1>

        <form onSubmit={submitHandler}>
          <input
            type="file"
            accept=".pdf"
            className="border p-3 rounded w-full"
            onChange={(e) =>
              setFile(e.target.files[0])
            }
          />

          <button className="bg-blue-600 text-white px-6 py-3 rounded mt-6">
            Upload Resume
          </button>
        </form>
      </div>
    </>
  );
};

export default ResumeUpload;