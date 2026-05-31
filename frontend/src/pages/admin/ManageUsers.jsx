import {
  useEffect
} from "react";

import {
  useDispatch,
  useSelector
} from "react-redux";

import {
  getUsers,
  blockUser,
  unblockUser,
  deleteUser
} from "../../features/admin/adminSlice";

import AdminLayout from "../../layouts/AdminLayout";

import UserTable from "../../components/admin/UserTable";

const ManageUsers = () => {
  const dispatch = useDispatch();

  const { users } =
    useSelector(
      (state) => state.admin
    );

  useEffect(() => {
    dispatch(getUsers());
  }, [dispatch]);

  return (
    <AdminLayout>
      <div>
        <div className="flex justify-between mb-8">
          <h1 className="text-4xl font-bold">
            Manage Users
          </h1>

          <input
            type="text"
            placeholder="Search users..."
            className="border p-3 rounded-lg w-72"
          />
        </div>

        <UserTable
          users={users}
          onBlock={(id) =>
            dispatch(blockUser(id))
          }
          onUnblock={(id) =>
            dispatch(
              unblockUser(id)
            )
          }
          onDelete={(id) =>
            dispatch(deleteUser(id))
          }
        />
      </div>
    </AdminLayout>
  );
};

export default ManageUsers;