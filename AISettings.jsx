import { Bot, Save } from "lucide-react";
import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function AISettings() {
  const { aiSettings, updateAiSettings } = useApp();
  const [form, setForm] = useState(aiSettings);

  const handleSubmit = (event) => {
    event.preventDefault();
    updateAiSettings(form);
  };

  return (
    <div className="glass p-6 max-w-2xl">
      <div className="flex items-center gap-4">
        <div className="nexi-card-icon"><Bot size={22} /></div>
        <div>
          <h1 className="text-xl font-bold">AI Configuration</h1>
          <p className="text-sm text-[#9fb6d0]">Customize NEXI assistant</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input
          className="nexi-input"
          value={form.assistantName}
          onChange={(event) => setForm({ ...form, assistantName: event.target.value })}
          placeholder="AI Assistant Name"
        />

        <label className="text-sm text-[#eaf6ff]">Voice Speed</label>

        <input
          type="range"
          min="0.5"
          max="2"
          step="0.1"
          value={form.voiceSpeed}
          onChange={(event) => setForm({ ...form, voiceSpeed: Number(event.target.value) })}
          className="w-full"
        />

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={form.voiceEnabled}
            onChange={(event) => setForm({ ...form, voiceEnabled: event.target.checked })}
          />
          Enable Voice Replies
        </label>

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={form.autoGreeting}
            onChange={(event) => setForm({ ...form, autoGreeting: event.target.checked })}
          />
          Enable Auto Greeting
        </label>

        <button className="nexi-btn flex items-center justify-center gap-2">
          <Save size={18} />
          Save Settings
        </button>
      </form>
    </div>
  );
}