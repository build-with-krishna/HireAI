import { useEffect } from "react";

import {
  useDispatch,
  useSelector
} from "react-redux";

import { getCandidateAnalytics } from "../features/analytics/analyticsSlice";

import Navbar from "../components/Navbar";

import AnalyticsCard from "../components/AnalyticsCard";

import ATSChart from "../components/ATSChart";

import SkillsChart from "../components/SkillsChart";

const CandidateAnalytics = () => {
  const dispatch = useDispatch();

  const { candidateAnalytics } =
    useSelector(
      (state) => state.analytics
    );

  useEffect(() => {
    dispatch(getCandidateAnalytics());
  }, [dispatch]);

  if (!candidateAnalytics) {
    return null;
  }

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto mt-10">
        <h1 className="text-4xl font-bold mb-8">
          Candidate Analytics
        </h1>

        <div className="grid md:grid-cols-3 gap-5 mb-10">
          <AnalyticsCard
            title="Applications"
            value={
              candidateAnalytics.totalApplications
            }
          />

          <AnalyticsCard
            title="Saved Jobs"
            value={
              candidateAnalytics.savedJobs
            }
          />

          <AnalyticsCard
            title="ATS Score"
            value={`${candidateAnalytics.atsScore}%`}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <ATSChart
            score={
              candidateAnalytics.atsScore
            }
          />

          <SkillsChart
            statusBreakdown={
              candidateAnalytics.statusBreakdown
            }
          />
        </div>
      </div>
    </>
  );
};

export default CandidateAnalytics;