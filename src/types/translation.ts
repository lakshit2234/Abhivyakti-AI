// Core domain types for the Abhivyakti prototype.
// Kept intentionally small and stable so a real ML/translation backend
// can be dropped in behind translationService.ts without touching the UI.

export type TargetLanguage = "mr" | "hi";

export const LANGUAGE_LABELS: Record<TargetLanguage, { label: string; native: string }> = {
  mr: { label: "Marathi", native: "मराठी" },
  hi: { label: "Hindi", native: "हिन्दी" },
};

export type InputMode = "live" | "upload";

export type ProcessingStageId = "upload" | "analyse" | "translate";

export interface ProcessingStage {
  id: ProcessingStageId;
  label: string;
  description: string;
}

export type TranslationStatus = "completed" | "needs_review" | "failed";

export interface TranslationRequest {
  mode: InputMode;
  targetLanguage: TargetLanguage;
  videoFile?: File | null;
  /** Optional hint used only by the mock service to pick a deterministic sample. */
  demoScenarioId?: string;
}

export interface TranslationResult {
  status: TranslationStatus;
  recognizedGloss?: string;
  translatedText: string;
  targetLanguage: TargetLanguage;
  /** Always true until a validated ISL recognition model/API is connected. */
  isDemo: boolean;
  notes?: string;
  scenarioPrompt?: string;
}

export interface CameraPermissionState {
  status: "idle" | "requesting" | "granted" | "denied" | "unsupported" | "error";
  message?: string;
}
