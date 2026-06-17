import { CheckCircle2 } from "lucide-react";
import { sourceCards } from "@/utils/landingContent";

export default function Showcase() {
  return (
    <section
      id="showcase"
      className="bg-gradient-to-tr from-white via-amber-50/30 to-white py-24"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-amber-600">
            Showcase
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
            A calm workspace for messy historical questions.
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            The visual system keeps the product scholarly, readable, and ready for
            future interactive learning flows.
          </p>

          <div className="mt-8 space-y-4">
            {["Timeline-first study", "Source-backed reasoning", "Clean expansion path"].map(
              (item) => (
                <div key={item} className="flex items-center gap-3 text-slate-700">
                  <CheckCircle2 size={20} className="text-amber-500" aria-hidden="true" />
                  <span className="font-medium">{item}</span>
                </div>
              )
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xl shadow-amber-100/60">
          <div className="rounded-xl bg-slate-950 p-5 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">Inquiry Board</p>
                <p className="mt-1 text-xs text-slate-400">French Revolution</p>
              </div>
              <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-semibold text-white">
                Active
              </span>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {sourceCards.map((card) => (
                <div key={card.title} className="rounded-lg bg-white/10 p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-amber-200">
                    {card.type}
                  </p>
                  <h3 className="mt-3 text-sm font-semibold leading-6 text-white">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{card.note}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-lg bg-white p-4 text-slate-900">
              <p className="text-sm font-semibold">Synthesis prompt</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Connect economic pressure, political philosophy, and public action
                into one evidence-backed explanation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
