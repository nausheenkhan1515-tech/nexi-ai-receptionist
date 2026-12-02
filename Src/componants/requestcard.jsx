import { Check, X, CalendarDays, Clock, Mail, Phone } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function RequestCard({ request, showActions = false }) {
  const { updateAppointment } = useApp();

  const statusColor =
    request.status === "approved"
      ? "bg-nexi-mint/15 text-nexi-mint"
      : request.status === "rejected"
      ? "bg-rose-500/15 text-rose-400"
      : "bg-amber-500/15 text-amber-400";

  return (
    <div className="glass p-5">
      <div className="flex justify-between items-start gap-3">
        <div>
          <p className="font-bold text-lg">{request.type}</p>
          <p className="text-sm text-slate-400 mt-1">
            {request.message || "No additional message"}
          </p>
        </div>

        <span className={`text-xs px-3 py-1 rounded-full capitalize ${statusColor}`}>
          {request.status}
        </span>
      </div>

      <div className="mt-4 grid sm:grid-cols-2 gap-3 text-sm">
        <p className="flex items-center gap-2 text-slate-300">
          <CalendarDays size={15} className="text-nexi-violet" />
          {request.date}
        </p>

        <p className="flex items-center gap-2 text-slate-300">
          <Clock size={15} className="text-nexi-violet" />
          {request.time}
        </p>

        <p className="flex items-center gap-2 text-slate-300">
          <Mail size={15} className="text-nexi-violet" />
          {request.email}
        </p>

        <p className="flex items-center gap-2 text-slate-300">
          <Phone size={15} className="text-nexi-violet" />
          {request.phone}
        </p>
      </div>

      <div className="mt-4 pt-4 border-t border-nexi-border text-sm">
        <p className="text-slate-400">
          Name: <span className="text-white">{request.name}</span>
        </p>
        <p className="text-slate-400 mt-1">
          Requested by: <span className="text-white">{request.createdBy}</span>
        </p>

        {request.remarks && (
          <p className="text-slate-400 mt-2">
            HR Remarks: <span className="text-white">{request.remarks}</span>
          </p>
        )}
      </div>

      {showActions && request.status === "pending" && (
        <div className="flex gap-3 mt-5">
          <button
            onClick={() =>
              updateAppointment(request.id, "approved", "Appointment approved by HR.")
            }
            className="flex-1 bg-nexi-mint/15 text-nexi-mint py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
          >
            <Check size={16} />
            Accept
          </button>

          <button
            onClick={() =>
              updateAppointment(request.id, "rejected", "Appointment rejected by HR.")
            }
            className="flex-1 bg-rose-500/15 text-rose-400 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
          >
            <X size={16} />
            Reject
          </button>
        </div>
      )}
    </div>
  );
}