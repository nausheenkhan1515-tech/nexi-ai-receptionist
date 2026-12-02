import { useState, useRef, useEffect } from "react";
import { Bot, Send } from "lucide-react";
import NexiAvatar from "../components/NexiAvatar";
import { companyInfo } from "../data/mockData";
import { useApp } from "../context/AppContext";

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hello! I am NEXI, your AI receptionist. How can I help you?" },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);
  const { aiSettings } = useApp();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const getReply = (question) => {
    const text = question.toLowerCase();

    if (text.includes("time") || text.includes("hour")) {
      return `NEXI Tech office hours:\nMonday to Friday: ${companyInfo.openingHours.mondayToFriday}\nSaturday: ${companyInfo.openingHours.saturday}\nSunday: ${companyInfo.openingHours.sunday}`;
    }

    if (text.includes("interview") || text.includes("job")) {
      return `Interview requirements:\n- ${companyInfo.jobRequirements.join("\n- ")}\n\nInterview process:\n- ${companyInfo.interviewProcess.join("\n- ")}`;
    }

    if (text.includes("appointment") || text.includes("book")) {
      return `You can book an appointment from the Appointment Form page.\n\nAvailable timings:\n- ${companyInfo.appointmentTimings.join("\n- ")}`;
    }

    if (text.includes("service")) {
      return `NEXI Tech services:\n- ${companyInfo.services.join("\n- ")}`;
    }

    if (text.includes("department")) {
      return `Available departments:\n- ${companyInfo.departments.join("\n- ")}`;
    }

    return "I can help with NEXI Tech office hours, interviews, appointments, departments, services, and contact details.";
  };

  const sendMessage = (event) => {
    event.preventDefault();
    if (!input.trim()) return;

    const reply = getReply(input);

    setMessages((prev) => [
      ...prev,
      { from: "user", text: input },
      { from: "bot", text: reply },
    ]);

    if (aiSettings.voiceEnabled) {
      const speech = new SpeechSynthesisUtterance(reply);
      speech.lang = "en-IN";
      speech.rate = aiSettings.voiceSpeed;
      window.speechSynthesis.speak(speech);
    }

    setInput("");
  };

  return (
    <div className="glass h-[75vh] flex flex-col">
      <div className="p-5 border-b border-white/10 flex items-center gap-4">
        <NexiAvatar size={55} />
        <div>
          <h1 className="font-bold">NEXI AI Assistant</h1>
          <p className="text-xs text-[#9fb6d0]">
            Ask about interviews, appointments, and company details
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.from === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] p-4 rounded-2xl whitespace-pre-line ${
                message.from === "user"
                  ? "nexi-gradient text-[#04101f]"
                  : "bg-white/5 border border-white/10"
              }`}
            >
              {message.text}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={sendMessage} className="p-4 border-t border-white/10 flex gap-3">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          className="nexi-input mt-0"
          placeholder="Ask NEXI something..."
        />
        <button className="w-12 h-12 rounded-xl nexi-gradient grid place-items-center text-[#04101f]">
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}