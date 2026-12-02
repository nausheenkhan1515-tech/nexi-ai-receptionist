import { TrendingUp } from "lucide-react";

export default function StatCard({ title, value, growth, icon: Icon, color = "violet" }) {
  return (
    <div className="glass p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">{title}</p>
          <p className="text-3xl font-extrabold mt-2">{value}</p>
        </div>
        <div className={`w-12 h-12 rounded-2xl grid place-items-center bg-${color}-500/15 text-${color}-400`}>
          <Icon size={22} />
        </div>
      </div>
      <p className="mt-3 text-xs text-nexi-mint flex items-center gap-1">
        <TrendingUp size={14} /> {growth}
      </p>
    </div>
  );
}