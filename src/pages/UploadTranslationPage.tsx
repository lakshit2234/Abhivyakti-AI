import { useState } from "react";
import { LanguageSelector } from "../components/LanguageSelector";
import { VideoUploader } from "../components/VideoUploader";
import { ProcessingSteps } from "../components/ProcessingSteps";
import { TranslationResult } from "../components/TranslationResult";
import { DemoBadge } from "../components/Disclaimer";
import { useAppState } from "../state/AppState";
import { translationService } from "../services/translationService";
import type { ProcessingStage, ProcessingStageId } from "../types/translation";

type ViewState = "select" | "processing" | "result";

const STAGES: ProcessingStage[] = [
  { id: "upload", label: "Upload / prepare video", description: "Reading the selected file" },
  { id: "analyse", label: "Analyse signing", description: "Looking at hand, face and body movement (demo)" },
  { id: "translate", label: "Generate translation", description: "Producing the Marathi/Hindi text" },
];

export function UploadTranslationPage() {
  const { language, setLanguage, lastResult, setLastResult } = useAppState();
  const [file, setFile] = useState<File | null>(null);
  const [view, setView] = useState<ViewState>("select");
  const [currentStage, setCurrentStage] = useState<ProcessingStageId | null>(null);

  const startTranslation = async () => {
    if (!file) return;
    setView("processing");
    const result = await translationService.translate(
      { mode: "upload", targetLanguage: language, videoFile: file },
      (stage) => setCurrentStage(stage)
    );
    setLastResult(result);
    setView("result");
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-ink-950">Upload a Sign Language Video</h1>
        {view !== "select" && <DemoBadge />}
      </div>

      {view === "select" && (
        <div className="space-y-5">
          <div className="max-w-xs">
            <LanguageSelector value={language} onChange={setLanguage} />
          </div>
          <VideoUploader file={file} onFileSelected={setFile} />
          <button
            type="button"
            onClick={startTranslation}
            disabled={!file}
            className="w-full rounded-xl bg-ink-900 px-5 py-3 text-base font-semibold text-sand-50 hover:bg-ink-800 disabled:opacity-40 sm:w-auto"
          >
            Translate Video
          </button>
        </div>
      )}

      {view === "processing" && (
        <ProcessingSteps stages={STAGES} currentStageId={currentStage} onCancel={() => setView("select")} />
      )}

      {view === "result" && lastResult && (
        <div className="space-y-4">
          <TranslationResult result={lastResult} retryTo="/upload" />
          <button
            type="button"
            onClick={() => {
              setFile(null);
              setView("select");
            }}
            className="text-sm font-semibold text-ink-700 underline underline-offset-2 hover:text-ink-900"
          >
            Translate another video
          </button>
        </div>
      )}
    </div>
  );
}
