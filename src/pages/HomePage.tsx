import { Link } from "react-router-dom";
import { LanguageSelector } from "../components/LanguageSelector";
import { ModeCard } from "../components/ModeCard";
import { Disclaimer } from "../components/Disclaimer";
import { SignToTextMotif } from "../components/SignToTextMotif";
import { ExampleTicker } from "../components/ExampleTicker";
import { HowItWorks } from "../components/HowItWorks";
import { TrustStrip } from "../components/TrustStrip";
import { Reveal } from "../components/Reveal";
import { useAppState } from "../state/AppState";

export function HomePage() {
  const { language, setLanguage } = useAppState();

  return (
    <>
      {/* 1 — Hero */}
      <section className="bg-band-sand gutter relative isolate overflow-hidden py-[clamp(3rem,7vw,7rem)] lg:min-h-[min(46rem,88dvh)]">
        <div className="mesh" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="inner relative z-10 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-[clamp(2rem,5vw,6rem)]">
          <div>
            <h1 className="t-hero text-ink-950">
              Sign it. <span className="text-ink-600">They read it.</span>
            </h1>
            <p className="t-lead mt-6 max-w-2xl text-ink-800/85">
              Abhivyakti helps a Deaf or hard-of-hearing signer and a hearing counter staff member understand each
              other — translating Indian Sign Language into Marathi or Hindi.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/live"
                className="rounded-2xl bg-ink-900 px-7 py-4 text-lg font-bold text-sand-50 shadow-lg shadow-ink-900/25 transition-transform hover:-translate-y-0.5 hover:bg-ink-800"
              >
                Start live translation
              </Link>
              <Link
                to="/upload"
                className="glass rounded-2xl px-7 py-4 text-lg font-bold text-ink-900 transition-transform hover:-translate-y-0.5"
              >
                Upload a video
              </Link>
            </div>
            <div className="mt-8 max-w-md">
              <LanguageSelector value={language} onChange={setLanguage} />
            </div>
          </div>

          <div className="mx-auto w-full max-w-xl space-y-5">
            <div className="glass rounded-[2rem] p-4 sm:p-6">
              <SignToTextMotif className="mx-auto h-auto w-full max-w-md" />
            </div>
            <ExampleTicker />
          </div>
        </div>
      </section>

      {/* 2 — Mode selection */}
      <section aria-labelledby="modes-heading" className="bg-band-tint gutter section">
        <div className="inner">
          <div className="max-w-3xl">
            <p className="t-eyebrow text-ink-700">Choose a mode</p>
            <h2 id="modes-heading" className="t-h2 mt-3 text-ink-950">
              How would you like to sign?
            </h2>
            <p className="t-body mt-4 text-ink-800/85">
              Use your camera for a live exchange, or bring a recorded clip. Both give you the same readable result.
            </p>
          </div>
          <Reveal className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
            <div className="h-full">
              <ModeCard
                to="/live"
                title="Live Sign Translation"
                description="Use your camera to sign in real time and see the translated text instantly."
                icon={
                  <svg width="34" height="34" viewBox="0 0 26 26" fill="none" aria-hidden="true">
                    <rect x="3" y="7" width="15" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M18 11l5-3v10l-5-3" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                  </svg>
                }
              />
            </div>
            <div className="h-full">
              <ModeCard
                to="/upload"
                title="Upload Video"
                description="Already have a recorded sign language video? Upload it to get a translation."
                icon={
                  <svg width="34" height="34" viewBox="0 0 26 26" fill="none" aria-hidden="true">
                    <rect x="4" y="5" width="18" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M13 17v-7M9.5 13 13 9.5l3.5 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                }
                accent="gold"
              />
            </div>
          </Reveal>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <Link to="/counter" className="text-base font-semibold text-ink-700 underline underline-offset-4 hover:text-ink-950">
              Try two-way counter mode →
            </Link>
            <Link to="/help" className="text-base font-semibold text-ink-700 underline underline-offset-4 hover:text-ink-950">
              Help &amp; accessibility
            </Link>
          </div>
        </div>
      </section>

      {/* 3 — How it works */}
      <section aria-label="How it works" className="bg-band-sand gutter section">
        <div className="inner">
          <HowItWorks />
        </div>
      </section>

      {/* 4 — Trust strip */}
      <section aria-label="Built for real counters" className="bg-band-teal gutter section">
        <div className="inner">
          <TrustStrip />
        </div>
      </section>

      {/* 5 — Disclaimer band (footer follows from App) */}
      <section aria-label="Prototype disclaimer" className="bg-band-tint gutter py-[clamp(2.5rem,5vw,4rem)]">
        <div className="inner max-w-4xl">
          <Disclaimer />
        </div>
      </section>
    </>
  );
}
