export function HelpPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-extrabold text-ink-950">Help &amp; Accessibility</h1>

      <section className="mt-6 rounded-2xl border border-ink-900/10 bg-white p-6">
        <h2 className="text-lg font-bold text-ink-950">How it works</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-ink-800/90">
          <li>Choose Marathi or Hindi as the language you want to translate into.</li>
          <li>Sign live in front of the camera, or upload a recorded video.</li>
          <li>Read the translated text, hear it spoken aloud, or show it to counter staff.</li>
        </ol>
      </section>

      <section className="mt-5 rounded-2xl border border-ink-900/10 bg-white p-6">
        <h2 className="text-lg font-bold text-ink-950">Camera troubleshooting</h2>
        <ul className="mt-3 space-y-2 text-ink-800/90">
          <li>• If the browser asks for camera permission, choose "Allow".</li>
          <li>• If you accidentally blocked the camera, open your browser's site settings for this page and allow camera access, then reload.</li>
          <li>• Make sure no other app is currently using the camera.</li>
          <li>• Camera access is only requested after you choose live mode and tap "Enable Camera" — it is never on in the background.</li>
        </ul>
      </section>

      <section className="mt-5 rounded-2xl border border-ink-900/10 bg-white p-6">
        <h2 className="text-lg font-bold text-ink-950">Privacy</h2>
        <p className="mt-2 text-ink-800/90">
          In this prototype, video stays on your device: the live camera preview and any uploaded video are
          processed locally and are not uploaded to a server. Sample recordings are not saved, shared or
          reused.
        </p>
      </section>

      <section className="mt-5 rounded-2xl border border-ink-900/10 bg-white p-6">
        <h2 className="text-lg font-bold text-ink-950">Need more help?</h2>
        <p className="mt-2 text-ink-800/90">
          This is a prototype planning document demo. For questions about the Abhivyakti project, contact
          the team through your institution's usual channel.
        </p>
      </section>
    </div>
  );
}
