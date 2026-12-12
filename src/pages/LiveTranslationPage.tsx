import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CameraPreview } from "../components/CameraPreview";
import { LanguageSelector } from "../components/LanguageSelector";
import { ProcessingSteps } from "../components/ProcessingSteps";
import { TranslationResult } from "../components/TranslationResult";
import { DemoBadge } from "../components/Disclaimer";
import { useAppState } from "../state/AppState";
import { translationService } from "../services/translationService";
import type { CameraPermissionState, ProcessingStage, ProcessingStageId } from "../types/translation";

type ViewState = "instructions" | "camera" | "processing" | "result";

const STAGES: ProcessingStage[] = [
  { id: "analyse", label: "Analysing signing", description: "Looking at hand, face and body movement (demo)" },
  { id: "translate", label: "Generating translation", description: "Producing the Marathi/Hindi text" },
];

export function LiveTranslationPage() {
  const navigate = useNavigate();
  const { language, setLanguage, lastResult, setLastResult } = useAppState();
  const [view, setView] = useState<ViewState>("instructions");
  const [cameraState, setCameraState] = useState<CameraPermissionState>({ status: "idle" });
  const [currentStage, setCurrentStage] = useState<ProcessingStageId | null>(null);

  const startTranslation = async () => {
    setView("processing");
    const result = await translationService.translate(
      { mode: "live", targetLanguage: language },
      (stage) => setCurrentStage(stage)
    );
    setLastResult(result);
    setView("result");
  };

  const endSession = () => {
    setView("instructions");
    setLastResult(null);
    setCameraState({ status: "idle" });
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-ink-950">Live Sign Translation</h1>
        {view !== "instructions" && <DemoBadge />}
      </div>

      {view === "instructions" && (
        <div className="space-y-5">
          <div className="max-w-xs">
            <LanguageSelector value={language} onChange={setLanguage} />
          </div>
          <div className="rounded-2xl border border-ink-900/10 bg-white p-6">
            <h2 className="text-lg font-bold text-ink-950">Before you start</h2>
            <ul className="mt-3 space-y-2 text-sm text-ink-800/90">
              <li>• Keep your face, upper body and hands visible in the frame.</li>
              <li>• Use good, even lighting facing you.</li>
              <li>• Keep the phone or camera stable, ideally propped up.</li>
            </ul>
            <button
              type="button"
              onClick={() => setView("camera")}
              className="mt-5 w-full rounded-xl bg-ink-900 px-5 py-3 text-base font-semibold text-sand-50 hover:bg-ink-800 sm:w-auto"
            >
              Enable Camera
            </button>
          </div>
        </div>
      )}

      {view === "camera" && (
        <div className="space-y-4">
          <CameraPreview active onPermissionChange={setCameraState} />
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink-900/10 bg-white p-4">
            <span className="text-sm text-ink-800/80">
              {cameraState.status === "granted" ? "Camera ready" : "Starting camera…"}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={startTranslation}
                disabled={cameraState.status !== "granted"}
                className="rounded-xl bg-ink-900 px-5 py-2.5 text-sm font-semibold text-sand-50 hover:bg-ink-800 disabled:opacity-40"
              >
                Start Translation
              </button>
              {(cameraState.status === "denied" || cameraState.status === "error") && (
                <button
                  type="button"
                  onClick={() => setCameraState({ status: "idle" })}
                  className="rounded-xl border border-ink-900/20 px-4 py-2.5 text-sm font-semibold text-ink-900 hover:bg-ink-900/5"
                >
                  Retry
                </button>
              )}
              <button
                type="button"
                onClick={endSession}
                className="rounded-xl border border-ink-900/20 px-4 py-2.5 text-sm font-semibold text-ink-900 hover:bg-ink-900/5"
              >
                End session
              </button>
            </div>
          </div>
        </div>
      )}

      {view === "processing" && (
        <ProcessingSteps stages={STAGES} currentStageId={currentStage} onCancel={() => setView("camera")} />
      )}

      {view === "result" && lastResult && (
        <div className="space-y-4">
          <TranslationResult result={lastResult} retryTo="/live" large />
          <p className="text-center text-sm text-ink-800/70">
            For a counter interaction, this result can also be shown in a larger, high-contrast panel for staff.
          </p>
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => navigate("/counter")}
              className="text-sm font-semibold text-ink-700 underline underline-offset-2 hover:text-ink-900"
            >
              Open counter-mode panel →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
