import StatusBadge from "./StatusBadge";

const UserTable = ({
  users,
  onBlock,
  onUnblock,
  onDelete
}) => {
  return (
    <div className="bg-white rounded-2xl shadow overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-4 text-left">
              Name
            </th>

            <th className="p-4 text-left">
              Email
            </th>

            <th className="p-4 text-left">
              Role
            </th>

            <th className="p-4 text-left">
              Status
            </th>

            <th className="p-4 text-left">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr
              key={user._id}
              className="border-t"
            >
              <td className="p-4">
                {user.name}
              </td>

              <td className="p-4">
                {user.email}
              </td>

              <td className="p-4 capitalize">
                {user.role}
              </td>

              <td className="p-4">
                <StatusBadge
                  status={
                    user.isBlocked
                  }
                />
              </td>

              <td className="p-4 flex gap-2">
                {user.isBlocked ? (
                  <button
                    onClick={() =>
                      onUnblock(
                        user._id
                      )
                    }
                    className="bg-green-600 text-white px-4 py-2 rounded"
                  >
                    Unblock
                  </button>
                ) : (
                  <button
                    onClick={() =>
                      onBlock(
                        user._id
                      )
                    }
                    className="bg-yellow-500 text-white px-4 py-2 rounded"
                  >
                    Block
                  </button>
                )}

                <button
                  onClick={() =>
                    onDelete(user._id)
                  }
                  className="bg-red-600 text-white px-4 py-2 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;