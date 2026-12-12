import { Reveal } from "./Reveal";
import { DemoBadge } from "./Disclaimer";

function StepVisual({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative z-10 mx-auto flex h-36 w-full max-w-[16rem] items-center justify-center rounded-2xl bg-ink-900/[0.05]">
      {children}
    </div>
  );
}

const STEPS = [
  {
    title: "Sign naturally",
    body: "Choose Marathi or Hindi, then sign in front of your camera — or pick a video you already recorded.",
    visual: (
      <StepVisual>
        <svg width="96" height="104" viewBox="0 0 96 104" fill="none" aria-hidden="true" className="text-ink-900">
          <circle cx="44" cy="22" r="13" fill="currentColor" />
          <path d="M16 96c0-22 11-36 28-36s28 14 28 36z" fill="currentColor" opacity="0.85" />
          <g className="wave-hand">
            <rect x="68" y="14" width="10" height="36" rx="5" fill="#d9ac4c" />
            <rect x="80" y="20" width="9" height="30" rx="4.5" fill="#e8c77e" />
          </g>
        </svg>
      </StepVisual>
    ),
  },
  {
    title: "We read the signing",
    body: "The camera or video feeds the recognition step. In this prototype the processing is simulated for demonstration.",
    visual: (
      <StepVisual>
        <div className="flex flex-col items-center gap-3">
          <svg width="72" height="56" viewBox="0 0 72 56" fill="none" aria-hidden="true" className="text-ink-900">
            <rect x="3" y="10" width="46" height="36" rx="8" stroke="currentColor" strokeWidth="3.5" />
            <path d="M49 24l18-9v26l-18-9" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
            <circle cx="14" cy="20" r="3.5" fill="#c23b3b" className="rec-blink" />
          </svg>
          <div className="flex gap-2" aria-hidden="true">
            <span className="dot-bounce h-2.5 w-2.5 rounded-full bg-gold-500" />
            <span className="dot-bounce h-2.5 w-2.5 rounded-full bg-gold-500" />
            <span className="dot-bounce h-2.5 w-2.5 rounded-full bg-gold-500" />
          </div>
        </div>
      </StepVisual>
    ),
  },
  {
    title: "Read it — or hear it",
    body: "The meaning appears as large, high-contrast Marathi or Hindi text that counter staff can read, copy or play aloud.",
    visual: (
      <StepVisual>
        <div className="rounded-2xl rounded-bl-sm bg-ink-900 px-5 py-3 text-sand-50 shadow-lg">
          <p className="lang-devanagari text-lg font-semibold">मला मदत हवी आहे.</p>
        </div>
      </StepVisual>
    ),
  },
];

export function HowItWorks() {
  return (
    <div>
      <div className="mx-auto max-w-3xl text-center">
        <p className="t-eyebrow text-ink-700">How it works</p>
        <h2 className="t-h2 mt-3 text-ink-950">From signing to understanding in three steps</h2>
        <div className="mt-5 flex justify-center">
          <DemoBadge text="Illustrative walkthrough — sample output" />
        </div>
      </div>

      <Reveal className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
        {/* connector line, animated when revealed */}
        <div
          aria-hidden="true"
          className="flow-line pointer-events-none absolute left-1/2 top-6 bottom-6 w-0.5 -translate-x-1/2 bg-gradient-to-b from-gold-500 to-ink-700 md:left-[16%] md:right-[16%] md:top-[8.25rem] md:bottom-auto md:h-0.5 md:w-auto md:translate-x-0 md:bg-gradient-to-r"
        />
        {STEPS.map((step, i) => (
          <div key={step.title} className="glass relative rounded-3xl p-6 text-center sm:p-8">
            <span className="absolute -top-4 left-1/2 z-20 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full bg-ink-900 text-sm font-extrabold text-sand-50 ring-4 ring-sand-100">
              {i + 1}
            </span>
            <div className="mt-2">{step.visual}</div>
            <h3 className="t-h3 mt-6 text-ink-950">{step.title}</h3>
            <p className="t-body mt-2 text-ink-800/85">{step.body}</p>
          </div>
        ))}
      </Reveal>
    </div>
  );
}
