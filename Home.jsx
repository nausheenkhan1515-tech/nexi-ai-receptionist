import { Link } from "react-router-dom";
import {
  Bot,
  Mic,
  CalendarDays,
  Sparkles,
  ArrowRight,
  Building2,
  Cpu,
  Users,
} from "lucide-react";
import NexiAvatar from "../components/NexiAvatar";
import { companyInfo } from "../data/mockData";

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="glass m-4 p-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl nexi-gradient grid place-items-center font-extrabold text-[#04101f] nexi-glow">
            N
          </div>

          <p className="font-extrabold">NEXI Tech</p>
        </div>

        <Link to="/login" className="nexi-btn !w-auto !mt-0 px-6">
          Login
        </Link>
      </header>

      <section className="glass m-4 p-8 md:p-14 relative overflow-hidden text-center">
        <div className="absolute w-96 h-96 rounded-full bg-blue-600/25 blur-[130px] -top-24 -left-24" />
        <div className="absolute w-80 h-80 rounded-full bg-violet-600/25 blur-[120px] -bottom-24 -right-16" />

        <div className="relative">
          <span className="nexi-badge">
            <Sparkles size={14} />
            NEXI AI Receptionist
          </span>

          <div className="flex justify-center mt-10">
            <div className="nexi-float">
              <NexiAvatar size={190} />
              <h1 className="text-3xl md:text-5xl font-extrabold text-center leading-tight">
  A Smarter Welcome,{" "}
  <span className="nexi-gradient-text">
    A Better Conversation
  </span>
</h1>

<p className="text-slate-400 text-center text-sm md:text-base mt-4 max-w-xl mx-auto">
  Meet NEXI, your AI receptionist. Get instant answers, book appointments,
  and explore NEXI Tech services with ease.
</p>
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold mt-10 leading-tight">
            A Smarter Welcome. <br />
            <span className="nexi-gradient-text">A Better Conversation.</span>
          </h1>

          <p className="text-[#9fb6d0] mt-5 max-w-2xl mx-auto">
            Meet NEXI, your intelligent AI receptionist. She can answer visitor
            questions, guide interviews, book appointments, and assist your HR
            team in real time.
          </p>

          <div className="flex justify-center items-end gap-1.5 mt-10 h-14">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((bar) => (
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

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
            <Link to="/login" className="nexi-btn !w-auto px-8">
              Start Conversation
            </Link>

            <Link to="/login" className="nexi-btn !w-auto px-8">
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>

      <section className="m-4">
        <h2 className="text-3xl font-extrabold text-center">Our Services</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
          {companyInfo.services.map((service) => (
            <div key={service} className="glass p-6">
              <div className="nexi-card-icon">
                <Cpu size={22} />
              </div>

              <h3 className="font-bold mt-5">{service}</h3>
              <p className="text-sm text-[#9fb6d0] mt-2">
                NEXI helps visitors and teams with intelligent business support.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="glass m-4 p-8 md:p-12 text-center">
        <h2 className="text-3xl font-extrabold">How NEXI Works</h2>

        <div className="grid sm:grid-cols-3 gap-5 mt-10">
          <div className="glass p-6">
            <Bot className="text-cyan-400" size={35} />
            <h3 className="font-bold mt-4">Ask NEXI</h3>
            <p className="text-sm text-[#9fb6d0] mt-2">
              Visitors can ask about company, services, interviews, and timings.
            </p>
          </div>

          <div className="glass p-6">
            <CalendarDays className="text-blue-400" size={35} />
            <h3 className="font-bold mt-4">Book Appointment</h3>
            <p className="text-sm text-[#9fb6d0] mt-2">
              Users select department, date, and available time slot.
            </p>
          </div>

          <div className="glass p-6">
            <Users className="text-violet-400" size={35} />
            <h3 className="font-bold mt-4">HR Manages Requests</h3>
            <p className="text-sm text-[#9fb6d0] mt-2">
              HR reviews, approves, or rejects requests. Manager sees everything.
            </p>
          </div>
        </div>
      </section>

      <section className="glass m-4 p-8 md:p-12 text-center">
        <Building2 className="text-cyan-400" size={40} />
        <h2 className="text-3xl font-extrabold mt-4">Contact NEXI Tech</h2>
        <p className="text-[#9fb6d0] mt-3">{companyInfo.address}</p>
        <p className="text-[#9fb6d0]">{companyInfo.phone}</p>
        <p className="text-[#9fb6d0]">{companyInfo.email}</p>

        <Link to="/login" className="nexi-btn !w-auto px-8 mt-8">
          Get Started <ArrowRight size={18} className="inline" />
        </Link>
      </section>

      <footer className="glass m-4 p-6 text-center text-sm text-[#9fb6d0]">
        © 2026 NEXI Tech. AI Receptionist System.
      </footer>
    </div>
  );
}