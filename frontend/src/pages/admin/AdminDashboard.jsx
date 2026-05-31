import {
  useEffect
} from "react";

import {
  useDispatch,
  useSelector
} from "react-redux";

import {
  getDashboard
} from "../../features/admin/adminSlice";

import AdminLayout from "../../layouts/AdminLayout";

import StatCard from "../../components/admin/StatCard";

const AdminDashboard = () => {
  const dispatch = useDispatch();

  const { dashboard } =
    useSelector(
      (state) => state.admin
    );

  useEffect(() => {
    dispatch(getDashboard());
  }, [dispatch]);

  if (!dashboard) {
    return null;
  }

  return (
    <AdminLayout>
      <div>
        <h1 className="text-4xl font-bold mb-8">
          Platform Overview
        </h1>

        <div className="grid md:grid-cols-5 gap-5">
          <StatCard
            title="Users"
            value={
              dashboard.totalUsers
            }
          />

          <StatCard
            title="Recruiters"
            value={
              dashboard.totalRecruiters
            }
          />

          <StatCard
            title="Candidates"
            value={
              dashboard.totalCandidates
            }
          />

          <StatCard
            title="Jobs"
            value={
              dashboard.totalJobs
            }
          />

          <StatCard
            title="Applications"
            value={
              dashboard.totalApplications
            }
          />
        </div>

        <div className="bg-white rounded-2xl shadow mt-10 p-6">
          <h2 className="text-2xl font-bold mb-6">
            Recent Users
          </h2>

          <div className="space-y-4">
            {dashboard.recentUsers.map(
              (user) => (
                <div
                  key={user._id}
                  className="flex justify-between border-b pb-4"
                >
                  <div>
                    <h3 className="font-bold">
                      {user.name}
                    </h3>

                    <p className="text-gray-500">
                      {user.email}
                    </p>
                  </div>

                  <span className="capitalize bg-blue-100 text-blue-700 px-4 py-1 rounded-full h-fit">
                    {user.role}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;