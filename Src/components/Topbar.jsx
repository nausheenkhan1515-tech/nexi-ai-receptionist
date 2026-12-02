import NotificationBell from "./NotificationBell";
import { useApp } from "../context/AppContext";

export default function Topbar() {
  const { currentUser } = useApp();

  return (
    <header className="glass p-4 flex justify-between items-center mb-6">
      <div>
        <h2 className="font-bold">NEXI AI Receptionist</h2>
        <p className="text-xs text-[#9fb6d0]">
          {currentUser.role === "user"
            ? "Visitor Portal"
            : currentUser.role === "hr"
            ? "HR Portal"
            : "Manager Portal"}
        </p>
      </div>

      <div className="flex items-center gap-4">
        <NotificationBell />

        <div className="text-right hidden sm:block">
          <p className="font-semibold">{currentUser.name}</p>
          <p className="text-xs text-[#9fb6d0] capitalize">
            {currentUser.role}
          </p>
        </div>
      </div>
    </header>
  );
}