import { useState } from "react";

import {
  Bell
} from "lucide-react";

import { useSelector } from "react-redux";

import NotificationDropdown from "./NotificationDropdown";

const NotificationBell = () => {
  const [open, setOpen] =
    useState(false);

  const { unreadCount } =
    useSelector(
      (state) => state.notifications
    );

  return (
    <div className="relative">
      <button
        onClick={() =>
          setOpen(!open)
        }
        className="relative"
      >
        <Bell size={28} />

        {unreadCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full text-xs px-2 py-1">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <NotificationDropdown />
      )}
    </div>
  );
};

export default NotificationBell;