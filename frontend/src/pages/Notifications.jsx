import {
  useEffect
} from "react";

import {
  useDispatch,
  useSelector
} from "react-redux";

import {
  getNotifications,
  markNotificationRead
} from "../features/notifications/notificationSlice";

import NotificationCard from "../components/NotificationCard";

import Navbar from "../components/Navbar";

const Notifications = () => {
  const dispatch = useDispatch();

  const { notifications } =
    useSelector(
      (state) => state.notifications
    );

  useEffect(() => {
    dispatch(getNotifications());
  }, [dispatch]);

  const readHandler = (id) => {
    dispatch(markNotificationRead(id));
  };

  return (
    <>
      <Navbar />

      <div className="max-w-5xl mx-auto mt-10">
        <h1 className="text-4xl font-bold mb-8">
          Notifications
        </h1>

        {notifications.map(
          (notification) => (
            <NotificationCard
              key={notification._id}
              notification={
                notification
              }
              onRead={readHandler}
            />
          )
        )}
      </div>
    </>
  );
};

export default Notifications;