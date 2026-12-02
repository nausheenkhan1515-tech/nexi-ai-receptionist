import { NavLink, useNavigate } from "react-router-dom";
import {
  Bot, Mic, FileText, ClipboardList, Users, BarChart3,
  Settings, LogOut, LayoutDashboard, UserCheck,
} from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Sidebar() {
  const { currentUser, logout } = useApp();
  const navigate = useNavigate();

  const userLinks = [
    { to: "/", label: "Dashboard", icon: LayoutDashboard },
    { to: "/chatbot", label: "AI Chatbot", icon: Bot },
    { to: "/voice", label: "Voice Assistant", icon: Mic },
    { to: "/request-form", label: "Request Form", icon: FileText },
    { to: "/my-requests", label: "My Requests", icon: ClipboardList },
  ];

  const hrLinks = [
    { to: "/hr", label: "HR Dashboard", icon: UserCheck },
    { to: "/employees", label: "Employees", icon: Users },
  ];

  const managerLinks = [
    { to: "/manager", label: "Manager Dashboard", icon: LayoutDashboard },
    { to: "/employees", label: "Employees", icon: Users },
    { to: "/analytics", label: "Analytics", icon: BarChart3 },
    { to: "/settings", label: "Settings", icon: Settings },
  ];

  const links =
    currentUser?.role === "manager"
      ? managerLinks
      : currentUser?.role === "hr"
      ? [...userLinks, ...hrLinks]
      : userLinks;

  return (
    <aside className="hidden lg:flex w-72 shrink-0 border-r border-nexi-border bg-nexi-surface/70 p-5 flex-col">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-11 h-11 rounded-2xl nexi-gradient grid place-items-center font-extrabold">
          N
        </div>
        <div>
          <p className="font-extrabold text-lg">NEXI</p>
          <p className="text-xs text-slate-400">AI Receptionist</p>
        </div>
      </div>

      <nav className="space-y-1">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition ${
                isActive
                  ? "bg-nexi-violet/20 text-white border border-nexi-violet/40"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={() => {
          logout();
          navigate("/login");
        }}
        className="mt-auto flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-rose-400 hover:bg-rose-500/10"
      >
        <LogOut size={18} />
        Logout
      </button>
    </aside>
  );
}