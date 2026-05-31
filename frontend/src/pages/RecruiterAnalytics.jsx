import { useEffect } from "react";

import {
  useDispatch,
  useSelector
} from "react-redux";

import { getRecruiterAnalytics } from "../features/analytics/analyticsSlice";

import Navbar from "../components/Navbar";

import AnalyticsCard from "../components/AnalyticsCard";

import ApplicationChart from "../components/ApplicationChart";

const RecruiterAnalytics = () => {
  const dispatch = useDispatch();

  const { recruiterAnalytics } =
    useSelector(
      (state) => state.analytics
    );

  useEffect(() => {
    dispatch(getRecruiterAnalytics());
  }, [dispatch]);

  if (!recruiterAnalytics) {
    return null;
  }

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto mt-10">
        <h1 className="text-4xl font-bold mb-8">
          Recruiter Analytics
        </h1>

        <div className="grid md:grid-cols-4 gap-5 mb-10">
          <AnalyticsCard
            title="Total Jobs"
            value={
              recruiterAnalytics.totalJobs
            }
          />

          <AnalyticsCard
            title="Applications"
            value={
              recruiterAnalytics.totalApplications
            }
          />

          <AnalyticsCard
            title="Shortlisted"
            value={
              recruiterAnalytics.shortlistedCandidates
            }
          />

          <AnalyticsCard
            title="Hired"
            value={
              recruiterAnalytics.hiredCandidates
            }
          />
        </div>

        <ApplicationChart
          data={
            recruiterAnalytics.monthlyApplications
          }
        />
      </div>
    </>
  );
};

export default RecruiterAnalytics;