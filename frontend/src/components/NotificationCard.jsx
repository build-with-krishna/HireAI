const NotificationCard = ({
  notification,
  onRead
}) => {
  return (
    <div
      className={`p-4 rounded shadow mb-4 ${
        notification.isRead
          ? "bg-white"
          : "bg-blue-50"
      }`}
    >
      <div className="flex justify-between">
        <div>
          <h2 className="font-bold text-lg">
            {notification.title}
          </h2>

          <p className="mt-1">
            {notification.message}
          </p>
        </div>

        {!notification.isRead && (
          <button
            onClick={() =>
              onRead(notification._id)
            }
            className="bg-blue-600 text-white px-4 py-1 rounded"
          >
            Mark Read
          </button>
        )}
      </div>
    </div>
  );
};

export default NotificationCard;