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
  const iconBg = accent === "gold" ? "bg-gold-400/25 text-gold-600" : "bg-ink-900/8 text-ink-900";

  return (
    <button
      type="button"
      onClick={() => navigate(to)}
      className="group flex h-full w-full flex-col items-start gap-4 rounded-2xl border border-ink-900/10 bg-white p-6 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
    >
      <span className={`flex h-14 w-14 items-center justify-center rounded-xl ${iconBg}`}>{icon}</span>
      <span>
        <span className="block text-xl font-bold text-ink-950">{title}</span>
        <span className="mt-1 block text-base leading-snug text-ink-800/80">{description}</span>
      </span>
      <span className="mt-auto flex items-center gap-1 text-sm font-semibold text-ink-700 group-hover:text-ink-900">
        Start
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </button>
  );
}
