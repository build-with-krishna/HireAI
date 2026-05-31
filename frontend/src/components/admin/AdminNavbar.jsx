const AdminNavbar = () => {
  return (
    <div className="bg-white shadow px-8 py-5 flex justify-between items-center">
      <h2 className="text-2xl font-bold">
        Admin Dashboard
      </h2>

      <div className="flex items-center gap-4">
        <img
          src="https://i.pravatar.cc/40"
          alt=""
          className="w-10 h-10 rounded-full"
        />

        <div>
          <h3 className="font-bold">
            Super Admin
          </h3>

          <p className="text-sm text-gray-500">
            Platform Control
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminNavbar;