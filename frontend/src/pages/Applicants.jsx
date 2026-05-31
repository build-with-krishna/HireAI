import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import { getApplicants } from "../features/applications/applicationSlice";

import ApplicantCard from "../components/ApplicantCard";

import { useParams } from "react-router-dom";

import Navbar from "../components/Navbar";

const Applicants = () => {
  const { id } = useParams();

  const dispatch = useDispatch();

  const { applicants } = useSelector(
    (state) => state.applications
  );

  useEffect(() => {
    dispatch(getApplicants(id));
  }, [dispatch, id]);

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto mt-10">
        <h1 className="text-4xl font-bold mb-8">
          Applicants
        </h1>

        <div className="grid md:grid-cols-2 gap-5">
          {applicants.map((applicant) => (
            <ApplicantCard
              key={applicant._id}
              applicant={applicant}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default Applicants;