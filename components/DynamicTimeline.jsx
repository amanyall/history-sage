"use client";

import { useEffect, useRef, useState } from "react";

const milestones = [
  { id: "ancient", label: "Ancient World", range: "Before 1400", x: 10 },
  { id: "renaissance", label: "Renaissance", range: "1400-1799", x: 36 },
  { id: "industrial", label: "Industrial Age", range: "1800-1999", x: 62 },
  { id: "modern", label: "Modern Era", range: "2000+", x: 86 },
  { id: "present", label: "Present Day", range: "2026", x: 96 },
];

export default function DynamicTimeline({ events = [], activeTheme, isLoading = false }) {
  const axisRef = useRef(null);
  const activeRef = useRef(null);
  const [pointerX, setPointerX] = useState(96);
  const activeYear = findYearText(events[0]) || "2026";
  const activeMilestone = events.length ? getEraId(activeYear) : "present";
  const activeMarker = milestones.find((milestone) => milestone.id === activeMilestone) ?? milestones.at(-1);

  useEffect(() => {
    const pointerFrame = window.requestAnimationFrame(() => {
      setPointerX(activeMarker.x);
    });
    const scrollTimer = window.setTimeout(() => {
      activeRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }, 80);

    return () => {
      window.cancelAnimationFrame(pointerFrame);
      window.clearTimeout(scrollTimer);
    };
  }, [activeMarker.x, events]);

  return (
    <>
      {isLoading ? <ChariotWheel activeTheme={activeTheme} /> : null}

      <nav
        ref={axisRef}
        className="fixed bottom-0 left-0 right-0 z-50 overflow-x-auto px-4 pb-3 pt-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Historical timeline"
      >
        <div
          className="absolute top-1 z-20 -translate-x-1/2 transition-all duration-700 ease-in-out"
          style={{ left: `${pointerX}%` }}
        >
          <div className="mx-auto size-3 rounded-full bg-amber-500 shadow-[0_0_18px_rgba(245,158,11,0.9)]" />
          <div className="mx-auto mt-1 h-0 w-0 border-x-[7px] border-t-[9px] border-x-transparent border-t-amber-500" />
        </div>

        <div className="relative min-w-[760px]">
          <div className="absolute left-0 right-0 top-6 h-px bg-slate-200" />
          <div className="relative h-16">
            {milestones.map((milestone) => {
              const isActive = milestone.id === activeMilestone;

              return (
                <button
                  key={milestone.id}
                  ref={isActive ? activeRef : null}
                  type="button"
                  className={`group absolute top-0 flex w-32 -translate-x-1/2 flex-col items-center pt-2 text-center transition-all duration-700 ease-in-out ${
                    isActive ? "scale-105" : "scale-100 opacity-55 hover:opacity-100"
                  }`}
                  style={{ left: `${milestone.x}%` }}
                >
                  <span
                    className={`relative z-10 flex rounded-full transition-all duration-700 ${
                      isActive
                        ? `size-6 ${activeTheme.timeline} ring-8 ${activeTheme.ring}`
                        : "size-3 bg-slate-300 ring-4 ring-white"
                    }`}
                  />
                  <span
                    className={`mt-3 rounded-lg border px-3 py-1.5 text-xs transition-all duration-700 ${
                      isActive
                        ? `${activeTheme.border} ${activeTheme.softSurface} text-slate-900 opacity-100 shadow-sm`
                        : "border-transparent text-slate-400 opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    <span className="block font-semibold">{isActive ? activeYear : milestone.range}</span>
                    <span className="mt-0.5 block whitespace-nowrap">{milestone.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}

function ChariotWheel({ activeTheme }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-white/45 backdrop-blur-[2px]">
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-amber-200 bg-white/95 px-8 py-7 shadow-2xl shadow-amber-100/80">
        <svg
          className="size-20 animate-spin text-amber-800 [animation-duration:3s]"
          viewBox="0 0 100 100"
          role="img"
          aria-label="Heavy chariot wheel turning"
        >
          <circle cx="50" cy="50" r="39" fill="none" stroke="currentColor" strokeWidth="8" />
          <circle cx="50" cy="50" r="11" fill="currentColor" />
          {Array.from({ length: 12 }).map((_, index) => (
            <line
              key={index}
              x1="50"
              y1="50"
              x2="50"
              y2="14"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="5"
              transform={`rotate(${index * 30} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="45" fill="none" stroke="rgb(146 64 14)" strokeWidth="3" />
        </svg>
        <div className="text-center">
          <p className={`text-sm font-semibold ${activeTheme.text}`}>Travelling through time</p>
          <p className="mt-1 text-sm text-slate-600">The chariot is turning toward the archive.</p>
        </div>
      </div>
    </div>
  );
}

function getEraId(yearText) {
  const year = parseYear(yearText);

  if (!Number.isFinite(year) || year >= 2000) {
    return "modern";
  }

  if (year >= 1800) {
    return "industrial";
  }

  if (year >= 1400) {
    return "renaissance";
  }

  return "ancient";
}

function findYearText(event) {
  return (
    event?.year ??
    event?.fullDate ??
    event?.date ??
    event?.start_year ??
    event?.startYear ??
    event?.info?.years ??
    event?.info?.born ??
    event?.info?.died ??
    ""
  );
}

function parseYear(value) {
  const text = String(value ?? "");
  const matches = text.match(/\d{1,4}/g);

  if (!matches?.length) {
    return Number.NaN;
  }

  const year = Number(matches.at(-1));
  return /\bBC\b/i.test(text) ? -year : year;
}
