import type { ProcessingStage, ProcessingStageId } from "../types/translation";

interface Props {
  stages: ProcessingStage[];
  currentStageId: ProcessingStageId | null;
  onCancel: () => void;
}

export function ProcessingSteps({ stages, currentStageId, onCancel }: Props) {
  const currentIndex = stages.findIndex((s) => s.id === currentStageId);

  return (
    <div className="rounded-2xl border border-ink-900/10 bg-surface p-6 sm:p-8">
      <div className="mx-auto flex max-w-xs items-center justify-center">
        <div className="relative h-16 w-16" role="status" aria-live="polite">
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-ink-900/10 border-t-ink-900" />
        </div>
      </div>
      <p className="mt-4 text-center text-base font-semibold text-ink-950">
        Working on your translation…
      </p>
      <p className="mt-1 text-center text-sm text-ink-800/70">
        This is a demo processing sequence. No ISL recognition model is actually analysing video yet.
      </p>

      <ol className="mt-6 space-y-3">
        {stages.map((stage, i) => {
          const isDone = currentIndex > i || currentIndex === -1;
          const isActive = stage.id === currentStageId;
          return (
            <li key={stage.id} className="flex items-start gap-3">
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  isActive
                    ? "bg-ink-900 text-sand-50"
                    : isDone
                    ? "bg-ok-500/15 text-ok-500"
                    : "bg-ink-900/10 text-ink-800/50"
                }`}
                aria-hidden="true"
              >
                {isDone ? "✓" : i + 1}
              </span>
              <span>
                <span className={`block text-sm font-semibold ${isActive ? "text-ink-950" : "text-ink-800/80"}`}>
                  {stage.label}
                </span>
                <span className="block text-xs text-ink-800/60">{stage.description}</span>
              </span>
            </li>
          );
        })}
      </ol>

      <div className="mt-6 flex justify-center">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-ink-900/20 px-4 py-2 text-sm font-semibold text-ink-900 hover:bg-ink-900/5"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
