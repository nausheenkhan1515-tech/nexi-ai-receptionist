import { Bell, CheckCheck } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Notifications() {
  const { notifications, markAllRead } = useApp();

  return (
    <div className="space-y-5">
      <div className="glass p-6 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="nexi-card-icon"><Bell size={22} /></div>
          <div>
            <h1 className="text-xl font-bold">Notifications</h1>
            <p className="text-sm text-[#9fb6d0]">Live system updates</p>
          </div>
        </div>

        <button
          onClick={markAllRead}
          className="nexi-btn !w-auto !mt-0 px-5 flex items-center gap-2"
        >
          <CheckCheck size={18} />
          Mark All Read
        </button>
      </div>

      <div className="space-y-4">
        {notifications.map((item) => (
          <div
            key={item.id}
            className={`glass p-5 ${item.read ? "opacity-60" : ""}`}
          >
            <div className="flex justify-between">
              <h3 className="font-bold">{item.title}</h3>
              <span className="text-xs text-[#7f9cb8]">{item.time}</span>
            </div>

            <p className="text-sm text-[#9fb6d0] mt-2">{item.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}