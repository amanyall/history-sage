import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-tr from-amber-50/40 via-white to-white"
    >
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white px-3 py-1 text-sm font-medium text-slate-700 shadow-sm">
            <Sparkles size={16} className="text-amber-500" aria-hidden="true" />
            Built for sharper historical thinking
          </div>

          <h1 className="max-w-3xl text-5xl font-semibold leading-tight text-slate-900 sm:text-6xl">
            History Genius
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            A modern learning workspace for timelines, primary sources, and guided
            historical analysis.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#showcase"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-amber-500 px-6 text-base font-semibold text-white transition hover:bg-amber-600"
            >
              Explore Phase 1
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a
              href="#features"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-slate-200 bg-white px-6 text-base font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-50"
            >
              View Features
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-200/70">
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-5">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div>
                  <p className="text-sm font-semibold text-slate-900">Civilizations</p>
                  <p className="text-xs text-slate-500">Comparative timeline view</p>
                </div>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                  1450-1750
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {["Renaissance", "Mughal Empire", "Age of Exploration"].map((item, index) => (
                  <div key={item} className="grid grid-cols-[7rem_1fr] items-center gap-4">
                    <p className="text-sm font-medium text-slate-700">{item}</p>
                    <div className="h-3 overflow-hidden rounded-full bg-white">
                      <div
                        className="h-full rounded-full bg-amber-500"
                        style={{ width: `${62 + index * 11}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-white p-4">
                  <p className="text-2xl font-semibold text-slate-900">42</p>
                  <p className="mt-1 text-sm text-slate-500">Source cards</p>
                </div>
                <div className="rounded-lg bg-white p-4">
                  <p className="text-2xl font-semibold text-slate-900">18</p>
                  <p className="mt-1 text-sm text-slate-500">Guided prompts</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
