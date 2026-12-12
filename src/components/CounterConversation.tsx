import { useState } from "react";
import type { TargetLanguage, TranslationResult } from "../types/translation";
import { LANGUAGE_LABELS } from "../types/translation";
import { translationService } from "../services/translationService";
import { DemoBadge } from "./Disclaimer";

interface Props {
  language: TargetLanguage;
}

export function CounterConversation({ language }: Props) {
  const [deafMessage, setDeafMessage] = useState<TranslationResult | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [staffReply, setStaffReply] = useState("");
  const [sentReply, setSentReply] = useState<string | null>(null);

  const simulateDeafMessage = async () => {
    setIsListening(true);
    setDeafMessage(null);
    const result = await translationService.translate({
      mode: "live",
      targetLanguage: language,
      demoScenarioId: `counter:${language}:${Date.now() % 5}`,
    });
    setIsListening(false);
    setDeafMessage(result);
  };

  const sendReply = () => {
    if (!staffReply.trim()) return;
    setSentReply(staffReply.trim());
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <section aria-labelledby="deaf-panel" className="rounded-2xl border border-ink-900/10 bg-surface p-5">
        <h3 id="deaf-panel" className="text-sm font-bold uppercase tracking-wide text-ink-800/70">
          Deaf user
        </h3>
        <p className="mt-1 text-xs text-ink-800/60">Signed message, shown as text for staff to read.</p>

        <div className="mt-4 min-h-28 rounded-xl bg-ink-900/[0.04] p-4">
          {isListening && <p className="text-sm font-medium text-ink-800/70">Analysing signing…</p>}
          {!isListening && deafMessage && (
            <>
              <p className="lang-devanagari text-xl font-semibold text-ink-950">{deafMessage.translatedText}</p>
              <div className="mt-2">
                <DemoBadge text="Demo result" />
              </div>
            </>
          )}
          {!isListening && !deafMessage && (
            <p className="text-sm text-ink-800/50">No message yet. Simulate a signed message to continue.</p>
          )}
        </div>

        <button
          type="button"
          onClick={simulateDeafMessage}
          disabled={isListening}
          className="mt-4 w-full rounded-xl bg-ink-900 px-4 py-2.5 text-sm font-semibold text-sand-50 hover:bg-ink-800 disabled:opacity-50"
        >
          {isListening ? "Listening…" : "Simulate signed message"}
        </button>
      </section>

      <section aria-labelledby="staff-panel" className="rounded-2xl border border-ink-900/10 bg-surface p-5">
        <h3 id="staff-panel" className="text-sm font-bold uppercase tracking-wide text-ink-800/70">
          Staff
        </h3>
        <p className="mt-1 text-xs text-ink-800/60">
          Type a short reply in {LANGUAGE_LABELS[language].label}.
        </p>

        <label htmlFor="staff-reply" className="sr-only">
          Staff reply in {LANGUAGE_LABELS[language].label}
        </label>
        <textarea
          id="staff-reply"
          value={staffReply}
          onChange={(e) => setStaffReply(e.target.value)}
          rows={3}
          placeholder={`Type reply in ${LANGUAGE_LABELS[language].label}…`}
          className="lang-devanagari mt-4 w-full rounded-xl border border-ink-900/15 p-3 text-base focus:border-ink-900"
        />
        <button
          type="button"
          onClick={sendReply}
          className="mt-3 w-full rounded-xl border border-ink-900/20 px-4 py-2.5 text-sm font-semibold text-ink-900 hover:bg-ink-900/5"
        >
          Show illustrative response to Deaf user
        </button>

        {sentReply && (
          <div className="mt-4 rounded-xl bg-gold-400/15 p-4">
            <p className="lang-devanagari text-lg font-semibold text-ink-950">{sentReply}</p>
            <p className="mt-2 text-xs text-ink-800/60">
              Illustrative visual prompt only — sign-avatar / reverse sign generation is not implemented in this
              prototype.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
