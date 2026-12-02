import { Link } from "react-router-dom";
import {
  Bot,
  Mic,
  CalendarDays,
  ClipboardList,
  Bell,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import NexiAvatar from "../components/NexiAvatar";
import { useApp } from "../context/AppContext";

export default function UserDashboard() {
  const { currentUser, appointments } = useApp();

  const myRequests = appointments.filter(
    (item) => item.createdBy === currentUser.name
  );

  const pendingRequests = myRequests.filter(
    (item) => item.status === "pending"
  );

  const approvedRequests = myRequests.filter(
    (item) => item.status === "approved"
  );

  return (
    <div className="space-y-4">
      <div className="glass p-5 relative overflow-hidden">
        <div className="absolute w-52 h-52 rounded-full bg-blue-600/25 blur-[90px] -top-16 -right-10" />
        <div className="absolute w-44 h-44 rounded-full bg-violet-600/20 blur-[80px] -bottom-16 -left-8" />

        <div className="flex items-center gap-4 relative">
          <NexiAvatar size={75} />

          <div>
            <span className="nexi-badge">
              <Sparkles size={12} />
              NEXI AI Receptionist
            </span>

            <h1 className="text-xl font-extrabold mt-2">
              Welcome Back,{" "}
              <span className="nexi-gradient-text">
                {currentUser.name.split(" ")[0]}
              </span>
            </h1>

            <p className="text-slate-400 text-sm mt-1">
              Book an appointment, chat with NEXI, or check your request status.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        <div className="glass p-4">
          <p className="text-lg font-extrabold">{myRequests.length}</p>
          <p className="text-xs text-slate-400">My Requests</p>
        </div>

        <div className="glass p-4">
          <p className="text-lg font-extrabold text-amber-300">
            {pendingRequests.length}
          </p>
          <p className="text-xs text-slate-400">Pending</p>
        </div>

        <div className="glass p-4">
          <p className="text-lg font-extrabold text-cyan-300">
            {approvedRequests.length}
          </p>
          <p className="text-xs text-slate-400">Approved</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
        <Link to="/chatbot" className="glass p-4 group">
          <div className="nexi-card-icon">
            <Bot size={18} />
          </div>

          <h3 className="font-bold mt-3 text-sm">AI Chat Assistant</h3>
          <p className="text-xs text-slate-400 mt-1">
            Ask about office hours, interviews, and services
          </p>

          <p className="text-cyan-300 text-xs mt-3 flex items-center gap-1">
            Open <ArrowRight size={13} />
          </p>
        </Link>

        <Link to="/voice" className="glass p-4 group">
          <div className="nexi-card-icon">
            <Mic size={18} />
          </div>

          <h3 className="font-bold mt-3 text-sm">Voice Assistant</h3>
          <p className="text-xs text-slate-400 mt-1">
            Talk to NEXI and get voice replies
          </p>

          <p className="text-cyan-300 text-xs mt-3 flex items-center gap-1">
            Open <ArrowRight size={13} />
          </p>
        </Link>

        <Link to="/request-form" className="glass p-4 group">
          <div className="nexi-card-icon">
            <CalendarDays size={18} />
          </div>

          <h3 className="font-bold mt-3 text-sm">Book Appointment</h3>
          <p className="text-xs text-slate-400 mt-1">
            Select department, date, and available time
          </p>

          <p className="text-cyan-300 text-xs mt-3 flex items-center gap-1">
            Open <ArrowRight size={13} />
          </p>
        </Link>

        <Link to="/my-requests" className="glass p-4 group">
          <div className="nexi-card-icon">
            <ClipboardList size={18} />
          </div>

          <h3 className="font-bold mt-3 text-sm">My Requests</h3>
          <p className="text-xs text-slate-400 mt-1">
            Check your request status
          </p>

          <p className="text-cyan-300 text-xs mt-3 flex items-center gap-1">
            Open <ArrowRight size={13} />
          </p>
        </Link>

        <Link to="/notifications" className="glass p-4 group">
          <div className="nexi-card-icon">
            <Bell size={18} />
          </div>

          <h3 className="font-bold mt-3 text-sm">Notifications</h3>
          <p className="text-xs text-slate-400 mt-1">
            See updates about your requests
          </p>

          <p className="text-cyan-300 text-xs mt-3 flex items-center gap-1">
            Open <ArrowRight size={13} />
          </p>
        </Link>
      </div>
    </div>
  );
}