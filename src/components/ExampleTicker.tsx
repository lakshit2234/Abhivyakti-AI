import { useEffect, useState } from "react";
import { DEMO_SCENARIOS } from "../data/demoScenarios";
import { LANGUAGE_LABELS } from "../types/translation";
import { DemoBadge } from "./Disclaimer";

const INTERVAL_MS = 3200;

/** Cycles through the demo scenarios in Marathi + Hindi. Illustrative only. */
export function ExampleTicker() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % DEMO_SCENARIOS.length), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  const scenario = DEMO_SCENARIOS[index];

  return (
    <section aria-label="Example translation" className="glass rounded-3xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="t-eyebrow text-ink-700">Example translation</span>
        <DemoBadge text="Illustrative example" />
      </div>

      <div key={scenario.id} className="fade-swap mt-4 min-h-[9.5rem]">
        <p className="text-sm text-ink-800/70">
          Signed meaning: <span className="italic">“{scenario.englishGloss}”</span>
        </p>
        <div className="mt-3 space-y-2.5">
          {(["mr", "hi"] as const).map((lang) => (
            <p key={lang} className="flex items-baseline gap-3">
              <span className="w-14 shrink-0 text-xs font-bold uppercase tracking-wider text-ink-700">
                {LANGUAGE_LABELS[lang].label.slice(0, 3)}
              </span>
              <span className="lang-devanagari text-[clamp(1.25rem,2vw,1.7rem)] font-semibold leading-snug text-ink-950">
                {scenario.translations[lang]}
              </span>
            </p>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <div className="flex gap-1.5" aria-hidden="true">
          {DEMO_SCENARIOS.map((s, i) => (
            <span
              key={s.id}
              className={`h-1.5 rounded-full transition-all ${i === index ? "w-6 bg-ink-900" : "w-1.5 bg-ink-900/25"}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="rounded-lg px-2.5 py-1 text-xs font-semibold text-ink-700 hover:bg-ink-900/5"
        >
          {paused ? "▶ Resume examples" : "❚❚ Pause examples"}
        </button>
      </div>
    </section>
  );
}
