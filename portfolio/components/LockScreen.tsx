"use client";

import { useSyncExternalStore } from "react";
import { profile } from "@/data/profile";
import { Lotus } from "./Art";

const zone = "Asia/Phnom_Penh";
const clock = new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "2-digit", minute: "2-digit" });
const day = new Intl.DateTimeFormat("en-GB", { timeZone: zone, weekday: "long", day: "numeric", month: "long" });

// Ticks once a minute; the server renders a placeholder so hydration never disagrees about the time.
const subscribe = (onChange: () => void) => {
  const id = setInterval(onChange, 5000);
  return () => clearInterval(id);
};
const currentMinute = () => Math.floor(Date.now() / 60000);
const noMinute = () => null;

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as React.CSSProperties;

const notifications = [
  { app: "Status", icon: "●", tint: "bg-emerald-500", text: profile.status },
  { app: "Now building", icon: "▲", tint: "bg-rose", text: profile.now },
  { app: "Last role", icon: "◆", tint: "bg-[#1c1220]", text: "Mobile Developer Intern at BongKert Solutions, on the CINEMATE app" },
];

export default function LockScreen() {
  const minute = useSyncExternalStore(subscribe, currentMinute, noMinute);
  const now = minute === null ? null : new Date(minute * 60000);

  return (
    <div className="relative mx-auto w-[min(19rem,78vw)]">
      {/* Device body */}
      <div className="relative aspect-[9/19.5] rounded-[3rem] bg-[#1c1220] p-2.5 shadow-[0_40px_80px_-30px_rgb(60_20_50/0.55)]">
        <div className="relative h-full overflow-hidden rounded-[2.4rem] bg-gradient-to-b from-[#f9d9cf] via-[#e9cfe6] to-[#c6b6e8] text-[#2b1b2e]">
          <Lotus className="absolute -bottom-6 left-1/2 w-[130%] -translate-x-1/2 text-white/70" style={delay(0.8)} />

          <div aria-hidden className="absolute top-2.5 left-1/2 h-6 w-24 -translate-x-1/2 rounded-full bg-[#1c1220]" />

          <div className="relative px-5 pt-14 text-center">
            <p className="text-xs font-medium opacity-70">{now ? day.format(now) : "Phnom Penh"}</p>
            <p className="font-display text-6xl leading-none font-light tracking-tight soft" suppressHydrationWarning>
              {now ? clock.format(now) : "--:--"}
            </p>
            <p className="mt-1 text-[10px] tracking-[0.2em] uppercase opacity-60">Phnom Penh time</p>
          </div>

          <ul className="relative mt-6 space-y-2 px-3">
            {notifications.map(({ app, icon, tint, text }, index) => (
              <li
                key={app}
                className="notify rounded-2xl border border-white/60 bg-white/55 p-3 text-left backdrop-blur-md"
                style={delay(1 + index * 0.45)}
              >
                <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-wide uppercase opacity-70">
                  <span aria-hidden className={`grid size-4 place-items-center rounded-[5px] text-[7px] text-white ${tint}`}>
                    {icon}
                  </span>
                  {app}
                </p>
                <p className="mt-1 text-[12px] leading-snug">{text}</p>
              </li>
            ))}
          </ul>

          <div aria-hidden className="absolute bottom-2 left-1/2 h-1 w-28 -translate-x-1/2 rounded-full bg-[#2b1b2e]/50" />
        </div>
      </div>
    </div>
  );
}
