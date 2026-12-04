import React from "react";
import { Bot } from "lucide-react";


export default function NexiAvatar({ size = 110 }) {
  return (
    <div
      className="relative grid place-items-center"
      style={{ width: size, height: size }}
    >
      <div
        className="absolute rounded-full border-2 border-cyan-400/40 animate-ping"
        style={{
          width: size,
          height: size,
        }}
      />


      <div
        className="relative rounded-3xl nexi-gradient grid place-items-center nexi-glow"
        style={{
          width: size * 0.82,
          height: size * 0.82,
        }}
      >
        <div
          className="rounded-2xl bg-[#04101f] grid place-items-center border border-cyan-400/30"
          style={{
            width: size * 0.58,
            height: size * 0.48,
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="rounded-full bg-cyan-400"
              style={{
                width: size * 0.07,
                height: size * 0.07,
                boxShadow: "0 0 10px #00e5ff",
              }}
            />


            <div
              className="rounded-full bg-cyan-400"
              style={{
                width: size * 0.07,
                height: size * 0.07,
                boxShadow: "0 0 10px #00e5ff",
              }}
            />
          </div>
        </div>


        <Bot
          className="absolute text-cyan-300"
          size={size * 0.22}
          style={{
            bottom: size * 0.08,
          }}
        />
      </div>
    </div>
  );
}