import {
  useDispatch,
  useSelector
} from "react-redux";

import {
  markNotificationRead
} from "../features/notifications/notificationSlice";
import NotificationCard from "./NotificationCard"

const NotificationDropdown = () => {
  const dispatch = useDispatch();

  const { notifications } =
    useSelector(
      (state) => state.notifications
    );

  const readHandler = (id) => {
    dispatch(markNotificationRead(id));
  };

  return (
    <div className="absolute right-0 mt-3 w-96 bg-white rounded shadow-lg p-4 z-50">
      <h2 className="text-2xl font-bold mb-4">
        Notifications
      </h2>

      {notifications.length === 0 && (
        <p>No notifications</p>
      )}

      {notifications.map((notification) => (
        <div key={notification._id}>
          <NotificationCard
            notification={notification}
            onRead={readHandler}
          />
        </div>
      ))}
    </div>
  );
};

export default NotificationDropdown;