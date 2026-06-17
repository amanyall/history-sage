import { features } from "@/utils/landingContent";

export default function Features() {
  return (
    <section id="features" className="bg-white py-24">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-amber-600">
            Foundation
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
            Designed for clarity from the first screen.
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Phase 1 establishes a focused product direction with room for richer
            study tools later.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {features.map(({ title, description, Icon }) => (
            <article
              key={title}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex size-11 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                <Icon size={22} aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">{title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
