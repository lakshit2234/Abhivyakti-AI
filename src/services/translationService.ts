// Stable interface the UI depends on. The UI never talks to the mock logic
// directly — swap runMockTranslation for a real backend call here once a
// validated ISL recognition model / translation API is available, and the
// rest of the app needs no changes.

import { runMockTranslation } from "./mockTranslationService";
import type { TranslationRequest, TranslationResult } from "../types/translation";

export interface TranslationService {
  translate(
    request: TranslationRequest,
    onStage?: (stageId: "upload" | "analyse" | "translate") => void
  ): Promise<TranslationResult>;
}

// Keep the implementation mocked until a validated model/API is supplied.
export const translationService: TranslationService = {
  translate: runMockTranslation,
};
