const themeMap = {
  ancient: {
    name: "Stone Tablet",
    shell: "border-stone-400 bg-stone-200/90 text-stone-950 rounded-sm shadow-xl shadow-stone-300/60",
    heading: "font-serif tracking-wide",
    card: "border-stone-500 bg-stone-100/80 rounded-sm shadow-inner",
    field: "border-stone-300 bg-stone-50/40",
    label: "text-stone-700",
    badge: "bg-stone-700 text-stone-100",
    decoration: "before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_20%_20%,rgba(120,113,108,0.22),transparent_24%),radial-gradient(circle_at_80%_10%,rgba(87,83,78,0.16),transparent_22%)] before:content-['']",
  },
  renaissance: {
    name: "Royal Farman",
    shell: "border-amber-200 bg-amber-50/95 text-stone-900 rounded-xl shadow-2xl shadow-amber-100/80",
    heading: "font-serif italic tracking-wide",
    card: "border-amber-200 bg-[#fff7dc]/90 rounded-lg",
    field: "border-amber-200 bg-white/45",
    label: "text-amber-800",
    badge: "bg-red-900 text-amber-50",
    decoration: "before:absolute before:inset-y-0 before:left-0 before:w-4 before:bg-gradient-to-b before:from-amber-700 before:via-yellow-500 before:to-amber-800 before:content-[''] after:absolute after:inset-y-0 after:right-0 after:w-4 after:bg-gradient-to-b after:from-amber-800 after:via-yellow-500 after:to-amber-700 after:content-['']",
  },
  industrial: {
    name: "Newspaper Ledger",
    shell: "border-zinc-950 bg-zinc-50 text-zinc-950 rounded-none shadow-lg shadow-zinc-200",
    heading: "font-serif uppercase tracking-wide",
    card: "border-zinc-900 bg-[#faf8ef] rounded-none",
    field: "border-zinc-300 bg-white/60",
    label: "text-zinc-700",
    badge: "bg-zinc-950 text-zinc-50",
    decoration: "before:absolute before:left-5 before:right-5 before:top-5 before:border-t before:border-zinc-900 before:content-['']",
  },
  present: {
    name: "Glass Console",
    shell: "border-white/60 bg-white/40 text-slate-950 rounded-2xl shadow-2xl shadow-slate-200/70 backdrop-blur-md",
    heading: "font-sans tracking-normal",
    card: "border-white/70 bg-white/55 rounded-2xl backdrop-blur-md",
    field: "border-white/70 bg-white/50",
    label: "text-slate-500",
    badge: "bg-amber-100 text-amber-700",
    decoration: "",
  },
};

export default function ThematicResultsDisplay({ events = [], activeTheme = "" }) {
  const era = getEraFromTheme(activeTheme) || getEraFromEvent(events[0]);
  const theme = themeMap[era] ?? themeMap.present;

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-10">
      <div
        className={`relative overflow-hidden border p-5 sm:p-8 ${theme.shell} ${theme.decoration}`}
      >
        <div className="relative z-10">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className={`text-sm font-semibold uppercase ${theme.label}`}>{theme.name}</p>
              <h2 className={`mt-2 text-3xl font-bold text-current ${theme.heading}`}>
                Historical Records
              </h2>
            </div>
            {events.length ? (
              <span className={`w-fit rounded-full px-3 py-1 text-sm font-semibold ${theme.badge}`}>
                {events.length} records
              </span>
            ) : null}
          </div>

          {events.length ? (
            <div className={era === "industrial" ? "columns-1 gap-6 lg:columns-2" : "grid gap-5"}>
              {events.map((item, index) => (
                <article
                  key={item?.id ?? item?.name ?? index}
                  className={`mb-5 break-inside-avoid border p-5 ${theme.card}`}
                >
                  <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <h3 className={`text-xl font-bold ${theme.heading}`}>
                      {item?.name ?? item?.title ?? `Record ${index + 1}`}
                    </h3>
                    <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${theme.badge}`}>
                      {findYearText(item) || "Archive"}
                    </span>
                  </div>
                  <RawValue value={item} theme={theme} />
                </article>
              ))}
            </div>
          ) : (
            <div className={`border p-8 ${theme.card}`}>
              Search for a historical figure to reveal the archive medium.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function RawValue({ value, theme }) {
  if (Array.isArray(value)) {
    return (
      <div className="space-y-2">
        {value.map((item, index) => (
          <div key={index} className={`border p-3 ${theme.field}`}>
            <RawValue value={item} theme={theme} />
          </div>
        ))}
      </div>
    );
  }

  if (value && typeof value === "object") {
    return (
      <dl className="space-y-3">
        {Object.entries(value).map(([key, nestedValue]) => (
          <div key={key} className={`border p-3 ${theme.field}`}>
            <dt className={`text-xs font-bold uppercase tracking-wide ${theme.label}`}>
              {key.replaceAll("_", " ")}
            </dt>
            <dd className="mt-2 text-sm leading-6">
              <RawValue value={nestedValue} theme={theme} />
            </dd>
          </div>
        ))}
      </dl>
    );
  }

  if (value === null || value === undefined || value === "") {
    return <span className="opacity-60">Empty</span>;
  }

  return <span>{String(value)}</span>;
}

function getEraFromTheme(activeTheme) {
  const text = typeof activeTheme === "string" ? activeTheme.toLowerCase() : activeTheme?.name?.toLowerCase?.() ?? "";

  if (text.includes("ancient") || text.includes("stone")) return "ancient";
  if (text.includes("renaissance") || text.includes("farman") || text.includes("scroll")) return "renaissance";
  if (text.includes("industrial") || text.includes("newspaper") || text.includes("ledger")) return "industrial";
  if (text.includes("present") || text.includes("modern") || text.includes("glass")) return "present";

  return "";
}

function getEraFromEvent(event) {
  const year = parseYear(findYearText(event));

  if (!Number.isFinite(year) || year >= 2000) return "present";
  if (year >= 1800) return "industrial";
  if (year >= 1400) return "renaissance";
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

  if (!matches?.length) return Number.NaN;

  const year = Number(matches.at(-1));
  return /\bBC\b/i.test(text) ? -year : year;
}
