// Mock translation service — stands in for a future real ISL recognition +
// translation backend. Per the build spec: deterministic outputs, explicit
// "isDemo" flag, never presented as verified real-time understanding.

import { pickDeterministicScenario } from "../data/demoScenarios";
import type { TranslationRequest, TranslationResult } from "../types/translation";

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function runMockTranslation(
  request: TranslationRequest,
  onStage?: (stageId: "upload" | "analyse" | "translate") => void
): Promise<TranslationResult> {
  const seedKey =
    request.demoScenarioId ??
    (request.videoFile ? `${request.videoFile.name}:${request.videoFile.size}` : `live:${request.targetLanguage}`);

  const scenario = pickDeterministicScenario(seedKey);

  if (request.mode === "upload") {
    onStage?.("upload");
    await wait(650);
  }
  onStage?.("analyse");
  await wait(900);
  onStage?.("translate");
  await wait(650);

  return {
    status: "completed",
    recognizedGloss: scenario.englishGloss,
    translatedText: scenario.translations[request.targetLanguage],
    targetLanguage: request.targetLanguage,
    isDemo: true,
    scenarioPrompt: scenario.englishGloss,
    notes:
      "Example translation — a fixed demo result, not a verified reading of this specific signing or video.",
  };
}
