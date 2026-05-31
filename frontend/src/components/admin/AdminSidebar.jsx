import {
  LayoutDashboard,
  Users,
  Briefcase,
  FileText
} from "lucide-react";

import { Link } from "react-router-dom";

const AdminSidebar = () => {
  return (
    <div className="w-72 bg-gray-900 text-white min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-10 text-blue-400">
        HireAI Admin
      </h1>

      <nav className="space-y-4">
        <Link
          to="/admin/dashboard"
          className="flex items-center gap-3 p-3 rounded hover:bg-gray-800"
        >
          <LayoutDashboard />
          Dashboard
        </Link>

        <Link
          to="/admin/users"
          className="flex items-center gap-3 p-3 rounded hover:bg-gray-800"
        >
          <Users />
          Users
        </Link>

        <Link
          to="/admin/recruiters"
          className="flex items-center gap-3 p-3 rounded hover:bg-gray-800"
        >
          <Briefcase />
          Recruiters
        </Link>

        <Link
          to="/admin/reports"
          className="flex items-center gap-3 p-3 rounded hover:bg-gray-800"
        >
          <FileText />
          Reports
        </Link>
      </nav>
    </div>
  );
};

export default AdminSidebar;