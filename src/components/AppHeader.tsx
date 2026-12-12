import { Link, useLocation } from "react-router-dom";

export function AppHeader() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <header className="sticky top-0 z-30 border-b border-ink-900/10 bg-sand-50/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 rounded-lg" aria-label="Abhivyakti home">
          <img src="/abhivyakti-mark.svg" alt="" className="h-9 w-9" />
          <span className="text-lg font-extrabold tracking-tight text-ink-900 sm:text-xl">
            Abhivyakti
          </span>
        </Link>
        <nav className="flex items-center gap-1.5 sm:gap-2" aria-label="Primary">
          {!isHome && (
            <Link
              to="/"
              className="rounded-lg px-3 py-2 text-sm font-semibold text-ink-800 hover:bg-ink-900/5 sm:text-base"
            >
              Home
            </Link>
          )}
          <Link
            to="/help"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-ink-800 hover:bg-ink-900/5 sm:text-base"
          >
            Help
          </Link>
        </nav>
      </div>
    </header>
  );
}
