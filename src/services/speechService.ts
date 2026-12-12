// Thin wrapper around the Web Speech API's speechSynthesis, with graceful
// fallback when the browser or language voice isn't available.

import type { TargetLanguage } from "../types/translation";

const LANG_TAGS: Record<TargetLanguage, string> = {
  mr: "mr-IN",
  hi: "hi-IN",
};

export function isSpeechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function findVoiceFor(lang: TargetLanguage): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  const tag = LANG_TAGS[lang];
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang?.toLowerCase() === tag.toLowerCase()) ??
    voices.find((v) => v.lang?.toLowerCase().startsWith(tag.slice(0, 2))) ??
    null
  );
}

export interface SpeakResult {
  spoken: boolean;
  reason?: string;
}

export function speakText(text: string, lang: TargetLanguage): SpeakResult {
  if (!isSpeechSupported()) {
    return { spoken: false, reason: "Speech playback isn't supported in this browser." };
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voice = findVoiceFor(lang);
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = LANG_TAGS[lang];
    }
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
    if (!voice) {
      return {
        spoken: true,
        reason: `No dedicated ${LANG_TAGS[lang]} voice found on this device — using the closest available voice.`,
      };
    }
    return { spoken: true };
  } catch {
    return { spoken: false, reason: "Speech playback failed on this device." };
  }
}

export function stopSpeaking() {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}
