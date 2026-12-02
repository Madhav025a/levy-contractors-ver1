import { Fragment, useEffect, useState, type KeyboardEvent } from "react";

const VALUES = [
  {
    numeral: "I",
    name: "Integrity",
    role: "How we start",
    copy: "We tell clients the truth about scope, risk, and cost before the work begins, and we keep that same straight talk through closeout.",
  },
  {
    numeral: "II",
    name: "Quality",
    role: "How we build",
    copy: "Workmanship that holds up — engineered containment, careful removal, and a clean handover every crew leaves behind.",
  },
  {
    numeral: "III",
    name: "Reliability",
    role: "How we show up",
    copy: "We arrive when we say we will, keep the schedule we agreed to, and keep the site safe and running while we work.",
  },
  {
    numeral: "IV",
    name: "Customer Satisfaction",
    role: "How we finish",
    copy: "We stay easy to reach, answer questions quickly, and stand behind the work long after it is handed over.",
  },
];

const DURATION = 5500;

export function Values() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(
      () => setActive((i) => (i + 1) % VALUES.length),
      DURATION,
    );
    return () => window.clearInterval(id);
  }, [paused]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = VALUES.length - 1;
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

  const value = VALUES[active]!;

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
        aria-label="What Levy Contractors stands on"
        aria-orientation="horizontal"
        onKeyDown={onKey}
        className="flex items-center"
      >
        {VALUES.map((v, i) => (
          <Fragment key={v.name}>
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
              id={`value-tab-${i}`}
              aria-selected={i === active}
              aria-controls="value-panel"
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
                {v.numeral}
              </span>
            </button>
          </Fragment>
        ))}
      </div>

      <div
        id="value-panel"
        role="tabpanel"
        aria-labelledby={`value-tab-${active}`}
        key={active}
        className="anim-slide-up relative mt-8 min-h-[250px] overflow-hidden border-t border-ink-line pt-8"
      >
        <span
          aria-hidden
          className="pointer-events-none absolute right-0 -bottom-10 select-none font-display text-[170px] leading-none text-white/5"
        >
          {value.numeral}
        </span>
        <p className="eyebrow text-safety">{value.role}</p>
        <h3 className="mt-3 font-display text-4xl leading-none text-white md:text-5xl">
          {value.name}
        </h3>
        <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-white/65">{value.copy}</p>
        <div className="absolute right-0 bottom-0 left-0 h-px bg-white/10">
          <div
            className="anim-progress h-px bg-safety"
            style={{ animationPlayState: paused ? "paused" : "running" }}
          />
        </div>
      </div>

      <p className="mt-6 text-[11px] font-semibold tracking-[0.18em] text-white/35 uppercase">
        Established 1979 &middot; The values we work by
      </p>
    </div>
  );
}
