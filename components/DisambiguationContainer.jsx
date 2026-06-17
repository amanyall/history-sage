"use client";

import { useState } from "react";
import ThematicResultsDisplay from "@/components/ThematicResultsDisplay";

export default function DisambiguationContainer({ events = [], activeTheme }) {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const activeSelection = events.includes(selectedEvent) ? selectedEvent : null;

  if (!events.length) {
    return <ThematicResultsDisplay events={[]} activeTheme={activeTheme} />;
  }

  if (events.length === 1 || activeSelection) {
    return (
      <div className="transition-opacity duration-300 ease-out">
        {events.length > 1 ? (
          <div className="mx-auto flex w-full max-w-6xl px-6 pt-8">
            <button
              type="button"
              onClick={() => setSelectedEvent(null)}
              className="rounded-lg border border-amber-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-amber-50"
            >
              Back to Index
            </button>
          </div>
        ) : null}
        <ThematicResultsDisplay
          events={[activeSelection ?? events[0]]}
          activeTheme={activeTheme}
        />
      </div>
    );
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-10 transition-opacity duration-300 ease-out">
      <div className="rounded-2xl border border-amber-200 bg-[#fffaf0] p-5 shadow-xl shadow-amber-100/60 sm:p-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-amber-700">
              Historical Index
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900">
              Choose the record you mean.
            </h2>
          </div>
          <span className="w-fit rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-800">
            {events.length} matches
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {events.map((event, index) => (
            <button
              key={event?.id ?? event?.name ?? index}
              type="button"
              onClick={() => setSelectedEvent(event)}
              className="group rounded-xl border border-amber-200 bg-white/80 p-5 text-left shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-950">
                    {event?.name ?? event?.title ?? `Record ${index + 1}`}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-amber-700">
                    {getLifeSpan(event)}
                  </p>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  Open
                </span>
              </div>

              <p className="mt-4 text-sm text-slate-500">{getLocation(event)}</p>
              <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-700">
                {getTeaser(event)}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function getLifeSpan(event) {
  return event?.info?.years ?? event?.info?.born ?? event?.year ?? event?.date ?? "Era unknown";
}

function getLocation(event) {
  const born = event?.info?.born ?? "";
  const died = event?.info?.died ?? "";
  const place = event?.location ?? event?.place ?? event?.country ?? "";

  return place || trimDateWords(born) || trimDateWords(died) || "Location unknown";
}

function getTeaser(event) {
  return (
    event?.title ??
    event?.description ??
    event?.info?.occupation?.join?.(", ") ??
    event?.info?.notable_work?.join?.(", ") ??
    "A matching archive record from the historical index."
  );
}

function trimDateWords(value) {
  return String(value)
    .replace(/^\d{1,2}\s+[A-Za-z]+\s+\d{1,4}\s*(BC|AD)?\s*/i, "")
    .trim();
}
