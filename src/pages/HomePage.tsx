import { Link } from "react-router-dom";
import { LanguageSelector } from "../components/LanguageSelector";
import { ModeCard } from "../components/ModeCard";
import { Disclaimer } from "../components/Disclaimer";
import { useAppState } from "../state/AppState";

export function HomePage() {
  const { language, setLanguage } = useAppState();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink-950 sm:text-4xl">Abhivyakti</h1>
        <p className="mt-3 text-lg text-ink-800/80">
          Helping a Deaf or hard-of-hearing signer and a hearing counter staff member understand each
          other — translating Indian Sign Language into Marathi or Hindi.
        </p>
      </div>

      <div className="mx-auto mt-8 max-w-sm">
        <LanguageSelector value={language} onChange={setLanguage} />
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <ModeCard
          to="/live"
          title="Live Sign Translation"
          description="Use your camera to sign in real time and see the translated text instantly."
          icon={
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
              <rect x="3" y="7" width="15" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
              <path d="M18 11l5-3v10l-5-3" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            </svg>
          }
        />
        <ModeCard
          to="/upload"
          title="Upload Video"
          description="Already have a recorded sign language video? Upload it to get a translation."
          icon={
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
              <rect x="4" y="5" width="18" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
              <path d="M13 17v-7M9.5 13 13 9.5l3.5 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          }
          accent="gold"
        />
      </div>

      <div className="mt-6 flex flex-col items-center gap-3 text-center">
        <Link to="/counter" className="text-sm font-semibold text-ink-700 underline underline-offset-2 hover:text-ink-900">
          Try two-way counter mode →
        </Link>
        <Link to="/help" className="text-sm font-semibold text-ink-700 underline underline-offset-2 hover:text-ink-900">
          How it works
        </Link>
      </div>

      <div className="mt-10">
        <Disclaimer />
      </div>
    </div>
  );
}
