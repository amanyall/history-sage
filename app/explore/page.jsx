"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import DisambiguationContainer from "@/components/DisambiguationContainer";
import DynamicTimeline from "@/components/DynamicTimeline";

const defaultTheme = {
  name: "Raw API Response",
  surface: "bg-white",
  softSurface: "bg-amber-50",
  text: "text-amber-600",
  mutedText: "text-slate-600",
  border: "border-amber-200",
  badge: "bg-amber-100 text-amber-700",
  button: "bg-amber-500 text-white hover:bg-amber-600",
  timeline: "bg-amber-500",
  ring: "ring-amber-100",
};

export default function ExplorePage() {
  const resultsCache = useRef(new Map());
  const [searchQuery, setSearchQuery] = useState("");
  const [eventsList, setEventsList] = useState([]);
  const [loadingState, setLoadingState] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSearch(event) {
    event.preventDefault();

    const query = searchQuery.trim();
    if (!query) {
      return;
    }

    const cacheKey = query.toLowerCase();

    if (resultsCache.current.has(cacheKey)) {
      setEventsList(resultsCache.current.get(cacheKey));
      setLoadingState("success");
      setErrorMessage("");
      return;
    }

    setLoadingState("loading");
    setErrorMessage("");

    try {
      const response = await fetch(`/api/history?query=${encodeURIComponent(query)}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to load historical events.");
      }

      const nextEvents = Array.isArray(data.events) ? data.events : [];

      resultsCache.current.set(cacheKey, nextEvents);
      setEventsList(nextEvents);
      setLoadingState("success");
    } catch (error) {
      setEventsList([]);
      setErrorMessage(error.message);
      setLoadingState("error");
    }
  }

  return (
    <main className={`min-h-screen pb-48 ${defaultTheme.surface}`}>
      <section className={`border-b ${defaultTheme.border} ${defaultTheme.softSurface}`}>
        <div className="mx-auto w-full max-w-6xl px-6 py-12">
          <Link href="/" className={`text-sm font-semibold ${defaultTheme.text}`}>
            History Genius
          </Link>
          <div className="mt-8 max-w-3xl">
            <p className={`text-sm font-semibold uppercase tracking-wide ${defaultTheme.text}`}>
              Explore
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
              Search raw historical data.
            </h1>
            <p className={`mt-5 text-lg leading-8 ${defaultTheme.mutedText}`}>
              Query the secure internal API and inspect every field returned by the
              external source before we lock the next mapping layer.
            </p>
          </div>

          <form onSubmit={handleSearch} className="mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row">
            <label className="sr-only" htmlFor="history-search">
              Search history
            </label>
            <input
              id="history-search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Try: Julius Caesar"
              className={`h-12 flex-1 rounded-lg border ${defaultTheme.border} bg-white px-4 text-slate-900 outline-none transition focus:ring-4 ${defaultTheme.ring}`}
            />
            <button
              type="submit"
              disabled={loadingState === "loading"}
              className={`inline-flex h-12 items-center justify-center gap-2 rounded-lg px-5 font-semibold transition disabled:cursor-not-allowed disabled:opacity-70 ${defaultTheme.button}`}
            >
              <Search size={18} aria-hidden="true" />
              {loadingState === "loading" ? "Searching" : "Search"}
            </button>
          </form>

          {errorMessage ? (
            <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {errorMessage}
            </p>
          ) : null}
        </div>
      </section>

      <DisambiguationContainer events={eventsList} activeTheme={defaultTheme} />

      <div className="w-full">
        <DynamicTimeline
          events={eventsList}
          activeTheme={defaultTheme}
          isLoading={loadingState === "loading"}
        />
      </div>
    </main>
  );
}
