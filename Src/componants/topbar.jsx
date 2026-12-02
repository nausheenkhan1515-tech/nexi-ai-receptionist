import { Bell, Search } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Topbar() {
  const { currentUser, notifications } = useApp();

  return (
    <header className="sticky top-0 z-20 bg-nexi-bg/80 backdrop-blur border-b border-nexi-border px-4 md:px-7 py-4 flex items-center gap-4">
      <div className="hidden md:flex items-center gap-3 bg-nexi-card border border-nexi-border rounded-xl px-4 py-2.5 w-full max-w-md">
        <Search size={17} className="text-slate-500" />
        <input
          placeholder="Search anything..."
          className="bg-transparent outline-none text-sm w-full placeholder:text-slate-500"
        />
        <span className="text-xs text-slate-500">Ctrl + K</span>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <button className="relative p-2.5 rounded-xl bg-nexi-card border border-nexi-border">
          <Bell size={18} />
          {notifications.length > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-nexi-pink text-[10px] grid place-items-center">
              {notifications.length}
            </span>
          )}
        </button>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full nexi-gradient grid place-items-center font-bold">
            {currentUser?.name?.[0]}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold">{currentUser?.name}</p>
            <p className="text-xs uppercase text-nexi-violet">{currentUser?.role}</p>
          </div>
        </div>
      </div>
    </header>
  );
}