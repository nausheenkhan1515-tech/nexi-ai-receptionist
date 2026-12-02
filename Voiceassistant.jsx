import { useState } from "react";
import { Mic, Square, Volume2 } from "lucide-react";
import NexiAvatar from "../components/NexiAvatar";
import { companyInfo } from "../data/mockData";
import { useApp } from "../context/AppContext";

export default function VoiceAssistant() {
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState("");
  const [answer, setAnswer] = useState("");
  const { aiSettings } = useApp();

  const speak = (text) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-IN";
    speech.rate = aiSettings.voiceSpeed;
    window.speechSynthesis.speak(speech);
  };

  const getAnswer = (question) => {
    const text = question.toLowerCase();

    if (text.includes("time") || text.includes("hour")) {
      return `NEXI Tech office hours are Monday to Friday, ${companyInfo.openingHours.mondayToFriday}. Saturday, ${companyInfo.openingHours.saturday}. Sunday closed.`;
    }

    if (text.includes("interview") || text.includes("job")) {
      return `For an interview, submit a booking request. Requirements include relevant qualification, communication skills, basic computer knowledge, and willingness to learn.`;
    }

    if (text.includes("appointment") || text.includes("book")) {
      return `Available appointment timings are ${companyInfo.appointmentTimings.join(", ")}.`;
    }

    if (text.includes("service")) {
      return `NEXI Tech provides ${companyInfo.services.join(", ")}.`;
    }

    return "I can help with office hours, interviews, appointments, services, and contact details.";
  };

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      const message = "Your browser does not support voice recognition. Please use Google Chrome.";
      setAnswer(message);
      speak(message);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";

    recognition.onstart = () => {
      setListening(true);
      setHeard("");
      setAnswer("");
    };

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      const reply = getAnswer(text);
      setHeard(text);
      setAnswer(reply);
      speak(reply);
    };

    recognition.onerror = () => {
      setListening(false);
      const message = "I could not hear you. Please try again.";
      setAnswer(message);
      speak(message);
    };

    recognition.onend = () => setListening(false);
    recognition.start();
  };

  return (
    <div className="glass p-8 text-center relative overflow-hidden">
      <div className="absolute w-72 h-72 rounded-full bg-violet-600/25 blur-[120px] -top-20 -right-16" />

      <div className="relative">
        <div className="flex justify-center">
          <div className="nexi-float">
            <NexiAvatar size={150} />
          </div>
        </div>

        <h1 className="text-3xl font-extrabold mt-8">
          Talk to <span className="nexi-gradient-text">NEXI</span>
        </h1>

        <button
          onClick={startListening}
          className={`mt-10 w-24 h-24 rounded-full grid place-items-center mx-auto ${
            listening
              ? "bg-rose-600 scale-110"
              : "nexi-gradient hover:scale-105"
          }`}
        >
          {listening ? <Square size={30} /> : <Mic size={34} />}
        </button>

        <p className="text-sm text-[#9fb6d0] mt-4">
          {listening ? "Listening..." : "Tap to speak"}
        </p>

        {listening && (
          <div className="flex justify-center items-end gap-1.5 mt-6 h-14">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((bar) => (
              <span
                key={bar}
                className="voice-wave"
                style={{
                  height: `${12 + (bar % 4) * 10}px`,
                  animationDelay: `${bar * 0.08}s`,
                }}
              />
            ))}
          </div>
        )}

        {heard && (
          <p className="text-sm text-[#9fb6d0] mt-6">You said: {heard}</p>
        )}

        {answer && (
          <div className="glass p-5 mt-6 text-left flex gap-4">
            <Volume2 className="text-cyan-400" />
            <p className="whitespace-pre-line">{answer}</p>
          </div>
        )}
      </div>
    </div>
  );
}