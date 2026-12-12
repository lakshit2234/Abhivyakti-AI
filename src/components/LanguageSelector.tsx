import { LANGUAGE_LABELS, type TargetLanguage } from "../types/translation";

interface Props {
  value: TargetLanguage;
  onChange: (lang: TargetLanguage) => void;
  label?: string;
  compact?: boolean;
}

const OPTIONS: TargetLanguage[] = ["mr", "hi"];

export function LanguageSelector({ value, onChange, label = "Translate into", compact = false }: Props) {
  return (
    <div className={compact ? "" : "glass rounded-2xl p-4 sm:p-5"}>
      <span className="mb-2.5 block text-[0.95rem] font-semibold text-ink-800">{label}</span>
      <div role="radiogroup" aria-label={label} className="flex gap-2">
        {OPTIONS.map((lang) => {
          const meta = LANGUAGE_LABELS[lang];
          const selected = value === lang;
          return (
            <button
              key={lang}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(lang)}
              className={`flex-1 rounded-xl border-2 px-4 py-3.5 text-left transition-colors ${
                selected
                  ? "border-ink-900 bg-ink-900 text-sand-50"
                  : "border-ink-900/15 bg-surface/50 text-ink-900 backdrop-blur-sm hover:border-ink-900/40"
              }`}
            >
              <span className="block text-sm font-semibold">{meta.label}</span>
              <span className="lang-devanagari block text-lg">{meta.native}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
