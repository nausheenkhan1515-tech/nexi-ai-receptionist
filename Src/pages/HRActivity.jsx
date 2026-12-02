import { Activity } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function HRActivity() {
  const { activity } = useApp();

  return (
    <div className="space-y-5">
      <div className="glass p-6 flex items-center gap-4">
        <div className="nexi-card-icon"><Activity size={22} /></div>
        <div>
          <h1 className="text-xl font-bold">HR Activity</h1>
          <p className="text-sm text-[#9fb6d0]">Recent system activity</p>
        </div>
      </div>

      <div className="space-y-3">
        {activity.map((item) => (
          <div key={item.id} className="glass p-4 flex justify-between">
            <p>
              <span className="font-semibold">{item.user}</span> {item.action}
            </p>
            <span className="text-xs text-[#7f9cb8]">{item.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}