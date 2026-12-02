import StatCard from "../components/StatCard";
import RequestCard from "../components/RequestCard";
import {
  Users, CalendarDays, Clock, CheckCircle, XCircle, Activity, Bot,
} from "lucide-react";
import { useApp } from "../context/AppContext";

export default function ManagerDashboard() {
  const { appointments, employees, leaves, activity } = useApp();

  const pending = appointments.filter((item) => item.status === "pending");
  const approved = appointments.filter((item) => item.status === "approved");
  const rejected = appointments.filter((item) => item.status === "rejected");

  return (
    <div className="space-y-6">
      <div className="glass p-6">
        <h1 className="text-2xl font-bold">Manager Dashboard</h1>
        <p className="text-[#9fb6d0]">
          Complete company overview, HR performance, and AI activity
        </p>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard icon={<Users size={20} />} title="Total Employees" value={employees.length} color="bg-blue-600/25" />
        <StatCard icon={<CalendarDays size={20} />} title="Total Appointments" value={appointments.length} color="bg-violet-600/25" />
        <StatCard icon={<Clock size={20} />} title="Pending Requests" value={pending.length} color="bg-yellow-500/25" />
        <StatCard icon={<Bot size={20} />} title="AI Conversations" value={activity.length} color="bg-cyan-500/25" />
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <div className="glass p-6">
          <h2 className="font-bold">HR Performance</h2>

          <div className="mt-5 space-y-4">
            <div>
              <p className="text-sm text-[#9fb6d0]">Approved Requests</p>
              <div className="h-3 bg-white/10 rounded-full mt-2">
                <div
                  className="h-3 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                  style={{
                    width: `${appointments.length ? (approved.length / appointments.length) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>

            <div>
              <p className="text-sm text-[#9fb6d0]">Rejected Requests</p>
              <div className="h-3 bg-white/10 rounded-full mt-2">
                <div
                  className="h-3 rounded-full bg-gradient-to-r from-rose-500 to-red-600"
                  style={{
                    width: `${appointments.length ? (rejected.length / appointments.length) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="glass p-6">
          <h2 className="font-bold">AI Performance</h2>

          <div className="grid grid-cols-2 gap-4 mt-5">
            <div className="glass p-4">
              <p className="text-2xl font-bold">{activity.length}</p>
              <p className="text-xs text-[#9fb6d0]">AI Events</p>
            </div>

            <div className="glass p-4">
              <p className="text-2xl font-bold">{appointments.length}</p>
              <p className="text-xs text-[#9fb6d0]">Requests Handled</p>
            </div>
          </div>
        </div>
      </div>

      <div className="glass p-6">
        <h2 className="font-bold">Activity Log</h2>

        <div className="space-y-3 mt-4">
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

      <div className="space-y-4">
        <h2 className="font-bold">Complete Request Records</h2>

        {appointments.map((request) => (
          <RequestCard
            key={request.id}
            request={request}
            showActions={request.status === "pending"}
          />
        ))}
      </div>
    </div>
  );
}