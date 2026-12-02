import { useState } from "react";

export default function Settings() {
  const [settings, setSettings] = useState({
    assistantName: "NEXI",
    welcomeMessage: "Hello! How can I assist you today?",
    voiceEnabled: true,
    autoApprove: false,
  });

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-extrabold">AI Configuration</h1>

      <div className="glass p-6 mt-6 space-y-5">
        <div>
          <label className="text-sm text-slate-300">Assistant Name</label>
          <input
            value={settings.assistantName}
            onChange={(e) => setSettings({ ...settings, assistantName: e.target.value })}
            className="w-full mt-2 bg-nexi-surface border border-nexi-border rounded-xl px-4 py-3 outline-none"
          />
        </div>

        <div>
          <label className="text-sm text-slate-300">Welcome Message</label>
          <textarea
            rows={3}
            value={settings.welcomeMessage}
            onChange={(e) => setSettings({ ...settings, welcomeMessage: e.target.value })}
            className="w-full mt-2 bg-nexi-surface border border-nexi-border rounded-xl px-4 py-3 outline-none"
          />
        </div>

        <label className="flex items-center justify-between">
          <span className="text-sm">Enable Voice AI</span>
          <input
            type="checkbox"
            checked={settings.voiceEnabled}
            onChange={(e) => setSettings({ ...settings, voiceEnabled: e.target.checked })}
            className="w-5 h-5 accent-violet-500"
          />
        </label>

        <label className="flex items-center justify-between">
          <span className="text-sm">Auto-approve simple requests</span>
          <input
            type="checkbox"
            checked={settings.autoApprove}
            onChange={(e) => setSettings({ ...settings, autoApprove: e.target.checked })}
            className="w-5 h-5 accent-violet-500"
          />
        </label>

        <button className="nexi-gradient w-full py-3.5 rounded-xl font-bold">
          Save Settings
        </button>
      </div>
    </div>
  );
}