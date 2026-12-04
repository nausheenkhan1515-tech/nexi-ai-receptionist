import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Bot, Mic, CalendarDays, ClipboardList, Bell,
  Inbox, Users, CalendarClock, Activity, BarChart3, Settings,
  Cpu, Building2, LogOut,
} from "lucide-react";
import { useApp } from "../context/AppContext";


export default function Sidebar() {
  const { currentUser, logout } = useApp();
  const navigate = useNavigate();


  const userLinks = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/chatbot", label: "AI Chat Assistant", icon: Bot },
    { to: "/voice", label: "Voice Assistant", icon: Mic },
    { to: "/request-form", label: "Book Appointment", icon: CalendarDays },
    { to: "/my-requests", label: "My Requests", icon: ClipboardList },
    { to: "/notifications", label: "Notifications", icon: Bell },
  ];


  const hrLinks = [
    { to: "/hr", label: "HR Dashboard", icon: Inbox },
    { to: "/employees", label: "Employee Management", icon: Users },
    { to: "/leaves", label: "Leave Requests", icon: CalendarClock },
    { to: "/interviews", label: "Interview Scheduling", icon: CalendarDays },
    { to: "/hr-activity", label: "HR Activity", icon: Activity },
    { to: "/notifications", label: "Notifications", icon: Bell },
  ];


  const managerLinks = [
    { to: "/manager", label: "Manager Dashboard", icon: BarChart3 },
    { to: "/analytics", label: "AI Analytics", icon: Cpu },
    { to: "/employees", label: "Employee Management", icon: Users },
    { to: "/leaves", label: "Leave Management", icon: CalendarClock },
    { to: "/interviews", label: "Interview Scheduling", icon: CalendarDays },
    { to: "/ai-settings", label: "AI Configuration", icon: Bot },
    { to: "/settings", label: "System Settings", icon: Settings },
    { to: "/notifications", label: "Notifications", icon: Bell },
  ];


  const links =
    currentUser.role === "user"
      ? userLinks
      : currentUser.role === "hr"
      ? hrLinks
      : managerLinks;


  return (
    <aside className="w-72 min-h-screen glass m-4 p-5 hidden lg:block">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl nexi-gradient grid place-items-center font-extrabold text-[#04101f] nexi-glow">
          Z
        </div>


        <div>
          <p className="font-extrabold">NEXI Tech</p>
          <p className="text-[11px] text-[#9fb6d0]">AI Receptionist</p>
        </div>
      </div>


      <nav className="mt-8 space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `nexi-sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <link.icon size={18} />
            {link.label}
          </NavLink>
        ))}
      </nav>


      <button
        onClick={() => {
          logout();
          navigate("/login");
        }}
        className="mt-10 w-full flex items-center justify-center gap-2 bg-rose-900/25 text-rose-200 py-3 rounded-xl font-semibold"
      >
        <LogOut size={18} />
        Logout
      </button>
    </aside>
  );
}