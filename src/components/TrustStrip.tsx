import { Reveal } from "./Reveal";

const STATS = [
  { value: "2", label: "Target languages", note: "Marathi and Hindi" },
  { value: "2", label: "Ways to sign", note: "Live camera + recorded video" },
  { value: "100%", label: "On-device video", note: "Nothing is uploaded to a server" },
  { value: "Deaf-first", label: "UX principles", note: "Large text, clear status, no guesswork" },
];

export function TrustStrip() {
  return (
    <div>
      <div className="max-w-3xl">
        <p className="t-eyebrow text-gold-400">Built for real counters</p>
        <h2 className="t-h2 mt-3">Designed around the people at both sides of the desk</h2>
      </div>
      <Reveal className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="border-t border-white/20 pt-5">
            <p className={`t-stat whitespace-nowrap text-gold-400 ${s.value.length > 4 ? "!text-[clamp(2.25rem,4.4vw,3.9rem)] !leading-[1.15]" : ""}`}>{s.value}</p>
            <p className="mt-3 text-lg font-bold">{s.label}</p>
            <p className="mt-1 text-[0.95rem] opacity-75">{s.note}</p>
          </div>
        ))}
      </Reveal>
    </div>
  );
}
