import { Fragment, useEffect, useState, type KeyboardEvent } from "react";

const GENERATIONS = [
  {
    numeral: "I",
    name: "Bobby Young",
    role: "Founder",
    copy: "Established the business in 1979 with a vision of quality workmanship and dependable service.",
  },
  {
    numeral: "II",
    name: "Kellye Bradley",
    role: "Second Generation",
    copy: "Carried the family legacy forward, growing the business while holding to its founding values.",
  },
  {
    numeral: "III",
    name: "Nick Bradley",
    role: "Third Generation",
    copy: "Leads the next chapter — the same values, a new generation of dedication.",
  },
];

const DURATION = 5500;

export function Generations() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(
      () => setActive((i) => (i + 1) % GENERATIONS.length),
      DURATION,
    );
    return () => window.clearInterval(id);
  }, [paused]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = GENERATIONS.length - 1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (i >= last ? 0 : i + 1));
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (i <= 0 ? last : i - 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(last);
    }
  };

  const gen = GENERATIONS[active]!;

  return (
    <div
      className="hairline-grid border border-ink-line bg-ink-soft/40 p-6 md:p-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        role="tablist"
        aria-label="Levy family generations"
        aria-orientation="horizontal"
        onKeyDown={onKey}
        className="flex items-center"
      >
        {GENERATIONS.map((g, i) => (
          <Fragment key={g.name}>
            {i > 0 && (
              <span
                aria-hidden
                className={`h-px flex-1 transition-colors duration-500 ${
                  i <= active ? "bg-safety" : "bg-white/15"
                }`}
              />
            )}
            <button
              type="button"
              role="tab"
              id={`gen-tab-${i}`}
              aria-selected={i === active}
              aria-controls="gen-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className="group flex shrink-0 flex-col items-center gap-3 px-2 outline-none"
            >
              <span
                className={`relative flex h-4 w-4 items-center justify-center rounded-full border transition-all duration-300 ${
                  i === active
                    ? "anim-pulse-ring border-safety bg-safety"
                    : "border-white/30 bg-transparent group-hover:border-safety"
                }`}
              />
              <span
                className={`font-display text-[13px] uppercase tracking-[0.14em] transition-colors ${
                  i === active ? "text-white" : "text-white/40 group-hover:text-white/70"
                }`}
              >
                {g.numeral}
              </span>
            </button>
          </Fragment>
        ))}
      </div>

      <div
        id="gen-panel"
        role="tabpanel"
        aria-labelledby={`gen-tab-${active}`}
        key={active}
        className="anim-slide-up relative mt-8 min-h-[250px] overflow-hidden border-t border-ink-line pt-8"
      >
        <span
          aria-hidden
          className="pointer-events-none absolute right-0 -bottom-10 select-none font-display text-[170px] leading-none text-white/5"
        >
          {gen.numeral}
        </span>
        <p className="eyebrow text-safety">{gen.role}</p>
        <h3 className="mt-3 font-display text-4xl leading-none text-white md:text-5xl">
          {gen.name}
        </h3>
        <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-white/65">{gen.copy}</p>
        <div className="absolute right-0 bottom-0 left-0 h-px bg-white/10">
          <div
            className="anim-progress h-px bg-safety"
            style={{ animationPlayState: paused ? "paused" : "running" }}
          />
        </div>
      </div>

      <p className="mt-6 text-[11px] font-semibold tracking-[0.18em] text-white/35 uppercase">
        Established 1979 &middot; Three generations
      </p>
    </div>
  );
}
