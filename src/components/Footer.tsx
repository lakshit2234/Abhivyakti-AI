import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="gutter border-t border-ink-900/10 bg-sand-100 py-10">
      <div className="inner flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <img src="/abhivyakti-mark.svg" alt="" className="h-10 w-10" />
          <div>
            <p className="text-lg font-extrabold tracking-tight text-ink-900">Abhivyakti</p>
            <p className="text-sm text-ink-800/75">Prototype — DYPIU</p>
          </div>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-ink-800">
          <Link to="/live" className="hover:text-ink-950">Live</Link>
          <Link to="/upload" className="hover:text-ink-950">Upload</Link>
          <Link to="/counter" className="hover:text-ink-950">Counter</Link>
          <Link to="/help" className="hover:text-ink-950">Help</Link>
          <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink-950">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.71 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.83-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.52.56.83 1.28.83 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0z" />
            </svg>
            GitHub <span className="font-normal opacity-70">(placeholder)</span>
          </a>
        </nav>
      </div>
      <p className="inner mt-6 text-xs text-ink-800/60">
        Prototype demonstration. Translation may be simulated and is not suitable for emergency, medical, legal or
        financial decisions.
      </p>
    </footer>
  );
}
