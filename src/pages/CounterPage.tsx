import { LanguageSelector } from "../components/LanguageSelector";
import { CounterConversation } from "../components/CounterConversation";
import { Disclaimer } from "../components/Disclaimer";
import { useAppState } from "../state/AppState";

export function CounterPage() {
  const { language, setLanguage } = useAppState();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-extrabold text-ink-950">Counter Mode</h1>
      <p className="mt-2 max-w-2xl text-ink-800/80">
        An illustrative two-way interaction: the Deaf user's signed message appears as text on one side,
        and staff can type a reply in the chosen language on the other.
      </p>

      <div className="mt-5 max-w-xs">
        <LanguageSelector value={language} onChange={setLanguage} />
      </div>

      <div className="mt-6">
        <CounterConversation language={language} />
      </div>

      <div className="mt-8">
        <Disclaimer />
      </div>
    </div>
  );
}
