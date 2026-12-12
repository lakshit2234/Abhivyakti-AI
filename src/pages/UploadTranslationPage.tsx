import { useState } from "react";
import { LanguageSelector } from "../components/LanguageSelector";
import { VideoUploader } from "../components/VideoUploader";
import { ProcessingSteps } from "../components/ProcessingSteps";
import { TranslationResult } from "../components/TranslationResult";
import { DemoBadge } from "../components/Disclaimer";
import { PageHeader } from "../components/PageHeader";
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
    <>
      <PageHeader
        title="Upload a Sign Language Video"
        subtitle="Choose a recorded clip and get its translation as text."
        aside={view !== "select" ? <DemoBadge /> : undefined}
      />
      <div className="gutter section">
        <div className="inner">

      {view === "select" && (
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-10">
          <div className="space-y-5">
            <LanguageSelector value={language} onChange={setLanguage} />
          <button
            type="button"
            onClick={startTranslation}
            disabled={!file}
            className="w-full rounded-xl bg-ink-900 px-5 py-3 text-base font-semibold text-sand-50 hover:bg-ink-800 disabled:opacity-40 sm:w-auto"
          >
            Translate Video
          </button>
          </div>
          <VideoUploader file={file} onFileSelected={setFile} />
        </div>
      )}

      {view === "processing" && (
        <ProcessingSteps stages={STAGES} currentStageId={currentStage} onCancel={() => setView("select")} />
      )}

      {view === "result" && lastResult && (
        <div className="mx-auto max-w-5xl space-y-4">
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
      </div>
    </>
  );
}
