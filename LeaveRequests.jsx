import { CalendarClock } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function LeaveRequests() {
  const { leaves, updateLeaveStatus, currentUser } = useApp();

  return (
    <div className="space-y-5">
      <div className="glass p-6 flex items-center gap-4">
        <div className="nexi-card-icon"><CalendarClock size={22} /></div>
        <div>
          <h1 className="text-xl font-bold">Leave Requests</h1>
          <p className="text-sm text-[#9fb6d0]">Approve or reject employee leaves</p>
        </div>
      </div>

      {leaves.map((leave) => (
        <div key={leave.id} className="glass p-5">
          <div className="flex justify-between">
            <div>
              <h3 className="font-bold">{leave.employeeName}</h3>
              <p className="text-sm text-[#9fb6d0]">
                {leave.leaveType} | {leave.fromDate} to {leave.toDate}
              </p>
              <p className="text-sm mt-2">{leave.reason}</p>
            </div>

            <span className={`nexi-status status-${leave.status}`}>
              {leave.status}
            </span>
          </div>

          {leave.status === "pending" && currentUser.role !== "user" && (
            <div className="flex gap-3 mt-5">
              <button
                onClick={() => updateLeaveStatus(leave.id, "approved")}
                className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 text-[#04101f] rounded-xl py-2.5 font-bold"
              >
                Approve
              </button>

              <button
                onClick={() => updateLeaveStatus(leave.id, "rejected")}
                className="flex-1 bg-gradient-to-r from-rose-600 to-red-700 rounded-xl py-2.5 font-bold"
              >
                Reject
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}