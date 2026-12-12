import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";

interface Props {
  to: string;
  title: string;
  description: string;
  icon: ReactNode;
  accent?: "ink" | "gold";
}

export function ModeCard({ to, title, description, icon, accent = "ink" }: Props) {
  const navigate = useNavigate();
  const iconBg = accent === "gold" ? "bg-gold-400/30 text-gold-600" : "bg-ink-900/10 text-ink-900";
  const glow = accent === "gold" ? "bg-gold-400" : "bg-ink-600";

  return (
    <button
      type="button"
      onClick={() => navigate(to)}
      className="glass group relative flex h-full min-h-[16rem] w-full flex-col items-start gap-5 overflow-hidden rounded-3xl p-7 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-9 lg:min-h-[20rem]"
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-25 blur-3xl transition-opacity group-hover:opacity-50 ${glow}`}
      />
      <span className={`relative flex h-16 w-16 items-center justify-center rounded-2xl sm:h-20 sm:w-20 ${iconBg}`}>{icon}</span>
      <span className="relative">
        <span className="t-h3 block text-ink-950">{title}</span>
        <span className="t-body mt-2 block text-ink-800/85">{description}</span>
      </span>
      <span className="relative mt-auto flex items-center gap-2 text-base font-bold text-ink-700 group-hover:text-ink-950">
        Start
        <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="transition-transform group-hover:translate-x-1">
          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </button>
  );
}
