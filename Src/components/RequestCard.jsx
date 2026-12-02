import { useApp } from "../context/AppContext";

export default function RequestCard({ request, showActions = false }) {
  const { updateStatus, currentUser } = useApp();

  return (
    <div className="glass p-5">
      <div className="flex justify-between items-start gap-4">
        <div>
          <h3 className="font-bold text-lg">{request.name}</h3>
          <p className="text-sm text-[#9fb6d0]">{request.email}</p>
          <p className="text-sm text-[#9fb6d0]">{request.phone}</p>
        </div>

        <span className={`nexi-status status-${request.status}`}>
          {request.status}
        </span>
      </div>

      <div className="grid sm:grid-cols-2 gap-3 mt-5 text-sm">
        <p><span className="text-[#9fb6d0]">Type:</span> {request.type}</p>
        <p><span className="text-[#9fb6d0]">Department:</span> {request.department}</p>
        <p><span className="text-[#9fb6d0]">Date:</span> {request.date}</p>
        <p><span className="text-[#9fb6d0]">Time:</span> {request.time}</p>
      </div>

      {request.message && (
        <p className="text-sm mt-4 bg-black/25 p-4 rounded-xl">
          {request.message}
        </p>
      )}

      <p className="text-xs text-[#7f9cb8] mt-4">
        Requested by {request.createdBy} on {request.createdAt}
      </p>

      {showActions && currentUser.role !== "user" && (
        <div className="flex gap-3 mt-5">
          <button
            onClick={() => updateStatus(request.id, "approved")}
            className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 text-[#04101f] rounded-xl py-2.5 font-bold"
          >
            Approve
          </button>

          <button
            onClick={() => updateStatus(request.id, "rejected")}
            className="flex-1 bg-gradient-to-r from-rose-600 to-red-700 rounded-xl py-2.5 font-bold"
          >
            Reject
          </button>
        </div>
      )}
    </div>
  );
}