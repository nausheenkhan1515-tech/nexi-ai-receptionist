import { Settings, Building2 } from "lucide-react";
import { companyInfo } from "../data/mockData";

export default function SystemSettings() {
  return (
    <div className="glass p-6">
      <div className="flex items-center gap-4">
        <div className="nexi-card-icon"><Settings size={22} /></div>
        <div>
          <h1 className="text-xl font-bold">System Settings</h1>
          <p className="text-sm text-[#9fb6d0]">Company information</p>
        </div>
      </div>

      <div className="glass p-5 mt-6">
        <Building2 className="text-cyan-400" />
        <h2 className="font-bold mt-3">{companyInfo.name}</h2>
        <p className="text-sm text-[#9fb6d0] mt-2">{companyInfo.about}</p>

        <div className="mt-4 space-y-2 text-sm">
          <p>Phone: {companyInfo.phone}</p>
          <p>Email: {companyInfo.email}</p>
          <p>Address: {companyInfo.address}</p>
        </div>
      </div>
    </div>
  );
}