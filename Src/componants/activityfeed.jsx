import { activity } from "../data/mockData";

export default function ActivityFeed() {
  return (
    <div className="glass p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold">Live Activity</h3>
        <span className="flex items-center gap-2 text-xs text-nexi-mint">
          <span className="w-2 h-2 rounded-full bg-nexi-mint animate-pulse" /> Live
        </span>
      </div>

      <div className="space-y-3">
        {activity.map((item) => (
          <div key={item.id} className="flex gap-3 items-start">
            <span className="w-2 h-2 mt-2 rounded-full nexi-gradient" />
            <div>
              <p className="text-sm">{item.text}</p>
              <p className="text-xs text-slate-500">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}