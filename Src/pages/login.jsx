import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, LogIn } from "lucide-react";
import { useApp } from "../context/AppContext";
import NexiAvatar from "../components/NexiAvatar";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useApp();
  const navigate = useNavigate();

  const inputStyle = {
    backgroundColor: "#0b1220",
    color: "#ffffff",
    border: "1px solid rgba(0,229,255,0.35)",
  };

  const placeholderStyle = {
    color: "#94a3b8",
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const user = login(email, password);

    if (!user) {
      setError("Invalid email or password");
      return;
    }

    if (user.role === "user") {
      navigate("/dashboard");
    } else if (user.role === "hr") {
      navigate("/hr");
    } else {
      navigate("/manager");
    }
  };

  return (
    <div className="min-h-screen grid place-items-center p-4 relative overflow-hidden">
      <div className="absolute w-96 h-96 rounded-full bg-blue-600/30 blur-[130px] -top-24 -left-20" />
      <div className="absolute w-80 h-80 rounded-full bg-violet-600/25 blur-[120px] -bottom-20 -right-16" />

      <div className="glass w-full max-w-md p-6 md:p-8 relative">
        <div className="flex flex-col items-center text-center">
          <NexiAvatar size={110} />

          <h1 className="text-2xl md:text-3xl font-extrabold mt-5">
            Welcome to{" "}
            <span className="nexi-gradient-text">NEXI Tech</span>
          </h1>

          <p className="text-slate-400 text-sm mt-2">
            AI Receptionist Portal
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6">
          <label className="text-sm text-slate-200">Email</label>

          <div className="relative mt-1">
            <Mail
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-xl py-3 pl-10 pr-4 outline-none text-white"
              style={inputStyle}
              placeholder="Enter your email"
              placeholderStyle={placeholderStyle}
              required
            />
          </div>

          <label className="text-sm text-slate-200 mt-4 block">
            Password
          </label>

          <div className="relative mt-1">
            <Lock
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-xl py-3 pl-10 pr-4 outline-none text-white"
              style={inputStyle}
              placeholder="Enter your password"
              placeholderStyle={placeholderStyle}
              required
            />
          </div>

          {error && (
            <p className="text-rose-300 text-sm mt-3">{error}</p>
          )}

          <button
            type="submit"
            className="nexi-btn flex items-center justify-center gap-2"
          >
            <LogIn size={18} />
            Login
          </button>
        </form>

        <p className="mt-5 text-xs text-slate-500 text-center">
          Contact the administrator if you do not have an account.
        </p>
      </div>
    </div>
  );
}