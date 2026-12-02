import { Cpu, Users, CalendarDays, Activity } from "lucide-react";
import StatCard from "../components/StatCard";
import { useApp } from "../context/AppContext";

export default function Analytics() {
  const { appointments, employees, activity } = useApp();

  return (
    <div className="space-y-6">
      <div className="glass p-6">
        <h1 className="text-2xl font-bold">AI Analytics</h1>
        <p className="text-[#9fb6d0]">Company and AI performance insights</p>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard icon={<Users size={20} />} title="Total Employees" value={employees.length} color="bg-blue-600/25" />
        <StatCard icon={<CalendarDays size={20} />} title="Total Requests" value={appointments.length} color="bg-violet-600/25" />
        <StatCard icon={<Activity size={20} />} title="Activity Events" value={activity.length} color="bg-cyan-500/25" />
        <StatCard icon={<Cpu size={20} />} title="AI Status" value="Active" color="bg-emerald-500/25" />
      </div>

      <div className="glass p-6">
        <h2 className="font-bold">Request Analytics</h2>

        <div className="grid sm:grid-cols-3 gap-4 mt-5">
          <div className="glass p-5">
            <p className="text-2xl font-bold">
              {appointments.filter((item) => item.status === "pending").length}
            </p>
            <p className="text-sm text-[#9fb6d0]">Pending</p>
          </div>

          <div className="glass p-5">
            <p className="text-2xl font-bold">
              {appointments.filter((item) => item.status === "approved").length}
            </p>
            <p className="text-sm text-[#9fb6d0]">Approved</p>
          </div>

          <div className="glass p-5">
            <p className="text-2xl font-bold">
              {appointments.filter((item) => item.status === "rejected").length}
            </p>
            <p className="text-sm text-[#9fb6d0]">Rejected</p>
          </div>
        </div>
      </div>
    </div>
  );
}