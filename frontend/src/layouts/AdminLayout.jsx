import AdminSidebar from "../components/admin/AdminSidebar";

import AdminNavbar from "../components/admin/AdminNavbar";

const AdminLayout = ({
  children
}) => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />

      <div className="flex-1">
        <AdminNavbar />

        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;