import { LanguageSelector } from "../components/LanguageSelector";
import { CounterConversation } from "../components/CounterConversation";
import { Disclaimer } from "../components/Disclaimer";
import { PageHeader } from "../components/PageHeader";
import { useAppState } from "../state/AppState";

export function CounterPage() {
  const { language, setLanguage } = useAppState();

  return (
    <>
      <PageHeader
        title="Counter Mode"
        subtitle="An illustrative two-way interaction: the Deaf user's signed message appears as text on one side, and staff can type a reply in the chosen language on the other."
      />
      <div className="gutter section">
        <div className="inner">
          <div className="max-w-sm">
            <LanguageSelector value={language} onChange={setLanguage} />
          </div>

          <div className="mt-8">
            <CounterConversation language={language} />
          </div>

          <div className="mt-10 max-w-4xl">
            <Disclaimer />
          </div>
        </div>
      </div>
    </>
  );
}
