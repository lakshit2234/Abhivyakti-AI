export function Disclaimer() {
  return (
    <p className="rounded-xl bg-ink-900/5 px-4 py-3 text-sm leading-snug text-ink-800">
      <strong className="font-semibold">Prototype demonstration.</strong> Translation may be
      simulated and is not suitable for emergency, medical, legal or financial decisions.
    </p>
  );
}

export function DemoBadge({ text = "Demo recognition — sample output" }: { text?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-600/40 bg-gold-400/20 px-3 py-1 text-xs font-semibold text-gold-600">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M6 3.5v3L8 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      {text}
    </span>
  );
}
