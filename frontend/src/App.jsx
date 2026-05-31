import {
  useEffect
} from "react";

import {
  useDispatch
} from "react-redux";

import {
  Toaster,
  toast
} from "react-hot-toast";

import socket from "./socket/socket";

import {
  addRealtimeNotification
} from "./features/notifications/notificationSlice";

import Router from "./routes/Router";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem(
        "userInfo"
      )
    );

    if (user) {
      socket.emit(
        "join",
        user._id
      );
    }

    socket.on(
      "newNotification",
      (notification) => {
        dispatch(
          addRealtimeNotification(
            notification
          )
        );

        toast.success(
          notification.title
        );
      }
    );

    return () => {
      socket.off(
        "newNotification"
      );
    };
  }, [dispatch]);

  return (
    <>
      <Toaster />

      <Router />
    </>
  );
}

export default App;