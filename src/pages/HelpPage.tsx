import { PageHeader } from "../components/PageHeader";
import { Disclaimer } from "../components/Disclaimer";

const CARD = "glass rounded-3xl p-6 sm:p-9";

export function HelpPage() {
  return (
    <>
      <PageHeader title="Help & Accessibility" subtitle="Everything you need to get started, fix camera issues, and understand how your video is handled." />
      <div className="gutter section">
        <div className="inner grid gap-6 lg:grid-cols-2 lg:gap-8">
          <section className={CARD}>
            <h2 className="t-h3 text-ink-950">How it works</h2>
            <ol className="t-body mt-4 list-decimal space-y-3 pl-6 text-ink-800/90">
              <li>Choose Marathi or Hindi as the language you want to translate into.</li>
              <li>Sign live in front of the camera, or upload a recorded video.</li>
              <li>Read the translated text, hear it spoken aloud, or show it to counter staff.</li>
            </ol>
          </section>

          <section className={CARD}>
            <h2 className="t-h3 text-ink-950">Camera troubleshooting</h2>
            <ul className="t-body mt-4 space-y-3 text-ink-800/90">
              <li>• If the browser asks for camera permission, choose "Allow".</li>
              <li>• If you accidentally blocked the camera, open your browser's site settings for this page and allow camera access, then reload.</li>
              <li>• Make sure no other app is currently using the camera.</li>
              <li>• Camera access is only requested after you choose live mode and tap "Enable Camera" — it is never on in the background.</li>
            </ul>
          </section>

          <section className={CARD}>
            <h2 className="t-h3 text-ink-950">Privacy</h2>
            <p className="t-body mt-4 text-ink-800/90">
              In this prototype, video stays on your device: the live camera preview and any uploaded video are
              processed locally and are not uploaded to a server. Sample recordings are not saved, shared or
              reused.
            </p>
          </section>

          <section className={CARD}>
            <h2 className="t-h3 text-ink-950">Need more help?</h2>
            <p className="t-body mt-4 text-ink-800/90">
              This is a prototype planning document demo. For questions about the Abhivyakti project, contact
              the team through your institution's usual channel.
            </p>
          </section>
        </div>
        <div className="inner mt-10 max-w-4xl">
          <Disclaimer />
        </div>
      </div>
    </>
  );
}
