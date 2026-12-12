import { Link, NavLink, useLocation } from "react-router-dom";
import { useTheme } from "../state/useTheme";

const NAV = [
  { to: "/live", label: "Live" },
  { to: "/upload", label: "Upload" },
  { to: "/counter", label: "Counter" },
];

const linkBase = "rounded-lg px-3 py-2 text-[0.95rem] font-semibold text-ink-800 hover:bg-ink-900/5 sm:text-base";

export function AppHeader() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <header className="sticky top-0 z-30 border-b border-ink-900/10 bg-sand-50/80 backdrop-blur-lg">
      <div className="gutter">
        <div className="inner flex items-center justify-between gap-3 py-3">
          <Link to="/" className="flex items-center gap-2.5 rounded-lg" aria-label="Abhivyakti home">
            <img src="/abhivyakti-mark.svg" alt="" className="h-9 w-9 sm:h-10 sm:w-10" />
            <span className="text-xl font-extrabold tracking-tight text-ink-900 sm:text-2xl">Abhivyakti</span>
          </Link>
          <nav className="flex items-center gap-0.5 sm:gap-1.5" aria-label="Primary">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `${linkBase} hidden md:inline-block ${isActive ? "bg-ink-900/8 text-ink-950" : ""}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            {!isHome && (
              <Link to="/" className={`${linkBase} md:hidden`}>
                Home
              </Link>
            )}
            <NavLink
              to="/help"
              className={({ isActive }) => `${linkBase} ${isActive ? "bg-ink-900/8 text-ink-950" : ""}`}
            >
              Help
            </NavLink>
            <button
              type="button"
              onClick={toggle}
              aria-pressed={isDark}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="ml-1 flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/15 text-ink-900 hover:bg-ink-900/5"
            >
              {isDark ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="2" />
                  <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
