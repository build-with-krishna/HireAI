import { useDispatch, useSelector } from "react-redux";

import { analyzeResume } from "../features/resume/resumeSlice";

import { useParams } from "react-router-dom";

import Navbar from "../components/Navbar";

import ATSCard from "../components/ATSCard";

const ATSDashboard = () => {
  const { id } = useParams();

  const dispatch = useDispatch();

  const { atsResult } = useSelector(
    (state) => state.resume
  );

  const analyzeHandler = async () => {
    dispatch(analyzeResume(id));
  };

  return (
    <>
      <Navbar />

      <div className="max-w-5xl mx-auto mt-10">
        <button
          onClick={analyzeHandler}
          className="bg-blue-600 text-white px-6 py-3 rounded mb-8"
        >
          Analyze Resume
        </button>

        {atsResult && (
          <ATSCard atsResult={atsResult} />
        )}
      </div>
    </>
  );
};

export default ATSDashboard;