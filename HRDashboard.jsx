import StatCard from "../components/StatCard";
import RequestCard from "../components/RequestCard";
import { Inbox, Clock, CheckCircle, XCircle, Users } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function HRDashboard() {
  const { appointments, employees, leaves } = useApp();

  const pending = appointments.filter((item) => item.status === "pending");
  const approved = appointments.filter((item) => item.status === "approved");
  const rejected = appointments.filter((item) => item.status === "rejected");

  return (
    <div className="space-y-6">
      <div className="glass p-6">
        <h1 className="text-2xl font-bold">HR Dashboard</h1>
        <p className="text-[#9fb6d0]">Manage employee and visitor requests</p>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-5 gap-5">
        <StatCard icon={<Users size={20} />} title="Total Employees" value={employees.length} color="bg-blue-600/25" />
        <StatCard icon={<Inbox size={20} />} title="Total Requests" value={appointments.length} color="bg-violet-600/25" />
        <StatCard icon={<Clock size={20} />} title="Pending Requests" value={pending.length} color="bg-yellow-500/25" />
        <StatCard icon={<CheckCircle size={20} />} title="Approved" value={approved.length} color="bg-cyan-500/25" />
        <StatCard icon={<XCircle size={20} />} title="Rejected" value={rejected.length} color="bg-rose-600/25" />
      </div>

      <div className="glass p-6">
        <h2 className="font-bold">Leave Requests</h2>

        <div className="space-y-3 mt-4">
          {leaves.map((leave) => (
            <div key={leave.id} className="glass p-4 flex justify-between">
              <div>
                <p className="font-semibold">{leave.employeeName}</p>
                <p className="text-xs text-[#9fb6d0]">
                  {leave.leaveType} | {leave.fromDate} to {leave.toDate}
                </p>
              </div>

              <span className={`nexi-status status-${leave.status}`}>
                {leave.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="font-bold">Appointment Requests</h2>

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