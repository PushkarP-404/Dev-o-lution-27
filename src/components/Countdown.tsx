"use client";

import { useEffect, useState } from "react";

// 25 December 2026, 00:00 (visitor's local time)
const TARGET = new Date(2026, 11, 25, 0, 0, 0).getTime();

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [
    { label: "Days", value: Math.floor(s / 86400) },
    { label: "Hours", value: Math.floor((s % 86400) / 3600) },
    { label: "Minutes", value: Math.floor((s % 3600) / 60) },
    { label: "Seconds", value: s % 60 },
  ];
}

export function Countdown() {
  // null until mounted, so server and client markup match
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setLeft(TARGET - Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (left !== null && left <= 0) {
    return (
      <p className="glass rounded-full px-8 py-3 text-xl font-bold tracking-wide">
        The wait is over 🚀
      </p>
    );
  }

  const items = left === null ? parts(0) : parts(left);

  return (
    <div
      role="timer"
      aria-label="Countdown to 25 December"
      className="flex gap-3 sm:gap-5"
    >
      {items.map(({ label, value }) => (
        <div
          key={label}
          className="glass flex w-18 flex-col items-center rounded-2xl py-2 sm:w-24 sm:py-3"
        >
          <span className="font-mono text-2xl font-bold tabular-nums sm:text-4xl">
            {left === null ? "--" : String(value).padStart(2, "0")}
          </span>
          <span className="mt-1 text-[0.65rem] font-medium uppercase tracking-widest text-white/70 sm:text-xs">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
