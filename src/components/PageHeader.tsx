import type { ReactNode } from "react";

interface Props {
  title: string;
  subtitle?: string;
  aside?: ReactNode;
}

/** Full-bleed tinted band that opens every inner page. */
export function PageHeader({ title, subtitle, aside }: Props) {
  return (
    <div className="bg-band-gold gutter relative overflow-hidden border-b border-ink-900/10 py-[clamp(2rem,5vw,4rem)]">
      <div className="mesh" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="inner relative z-10 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <h1 className="t-h1 text-ink-950">{title}</h1>
          {subtitle && <p className="t-lead mt-3 text-ink-800/85">{subtitle}</p>}
        </div>
        {aside}
      </div>
    </div>
  );
}
