import { Bell } from "lucide-react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function NotificationBell() {
  const { notifications } = useApp();
  const unread = notifications.filter((item) => !item.read).length;

  return (
    <Link
      to="/notifications"
      className="relative w-11 h-11 rounded-xl glass grid place-items-center"
    >
      <Bell size={20} />

      {unread > 0 && (
        <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-cyan-400 text-[#04101f] text-[10px] font-bold grid place-items-center">
          {unread}
        </span>
      )}
    </Link>
  );
}