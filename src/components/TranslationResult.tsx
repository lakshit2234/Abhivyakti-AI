import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { TranslationResult as TranslationResultType } from "../types/translation";
import { LANGUAGE_LABELS } from "../types/translation";
import { speakText, isSpeechSupported } from "../services/speechService";
import { DemoBadge } from "./Disclaimer";

interface Props {
  result: TranslationResultType;
  retryTo: string;
  large?: boolean;
}

export function TranslationResult({ result, retryTo, large = false }: Props) {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [speechNote, setSpeechNote] = useState<string | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result.translatedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setSpeechNote("Couldn't copy automatically — please select and copy the text manually.");
    }
  };

  const handleSpeak = () => {
    const outcome = speakText(result.translatedText, result.targetLanguage);
    setSpeechNote(outcome.reason ?? null);
  };

  return (
    <div className="rounded-2xl border border-ink-900/10 bg-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold text-ink-800/70">
          Translated into {LANGUAGE_LABELS[result.targetLanguage].label}
        </span>
        {result.isDemo && <DemoBadge text="Illustrative demo output" />}
      </div>

      <p
        className={`lang-devanagari mt-4 rounded-xl bg-ink-900/[0.04] p-5 font-semibold text-ink-950 ${
          large ? "text-3xl leading-snug sm:text-4xl" : "text-2xl leading-snug"
        }`}
      >
        {result.translatedText}
      </p>

      {result.recognizedGloss && (
        <p className="mt-3 text-sm text-ink-800/70">
          Source reading (demo): <span className="italic">“{result.recognizedGloss}”</span>
        </p>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={handleSpeak}
          disabled={!isSpeechSupported()}
          className="flex items-center gap-2 rounded-xl bg-ink-900 px-4 py-2.5 text-sm font-semibold text-sand-50 hover:bg-ink-800 disabled:opacity-40"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2 6v4h3l4 3V3L5 6H2Z" fill="currentColor" />
            <path d="M11 5.5a3 3 0 0 1 0 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          Speak translation
        </button>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-2 rounded-xl border border-ink-900/20 px-4 py-2.5 text-sm font-semibold text-ink-900 hover:bg-ink-900/5"
        >
          {copied ? "Copied ✓" : "Copy"}
        </button>
        <button
          type="button"
          onClick={() => navigate(retryTo)}
          className="flex items-center gap-2 rounded-xl border border-ink-900/20 px-4 py-2.5 text-sm font-semibold text-ink-900 hover:bg-ink-900/5"
        >
          Try again
        </button>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="flex items-center gap-2 rounded-xl border border-ink-900/20 px-4 py-2.5 text-sm font-semibold text-ink-900 hover:bg-ink-900/5"
        >
          Home
        </button>
      </div>

      {speechNote && <p className="mt-3 text-xs text-ink-800/60">{speechNote}</p>}
      {result.notes && <p className="mt-4 text-xs text-ink-800/50">{result.notes}</p>}
    </div>
  );
}
