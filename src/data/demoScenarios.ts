// Fixed, deterministic demo scenarios — exactly the illustrative examples from the
// Abhivyakti UI/UX Prototype Build Specification (section 7). These are UI
// demonstration examples only and are not claimed to be verified translations
// of particular ISL videos. Keep scenarios generic/fictional (section 9).

import type { TargetLanguage } from "../types/translation";

export interface DemoScenario {
  id: string;
  englishGloss: string;
  translations: Record<TargetLanguage, string>;
}

export const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: "register",
    englishGloss: "I need to register.",
    translations: {
      mr: "मला नोंदणी करायची आहे.",
      hi: "मुझे पंजीकरण करना है।",
    },
  },
  {
    id: "where-doctor",
    englishGloss: "Where is the doctor?",
    translations: {
      mr: "डॉक्टर कुठे आहेत?",
      hi: "डॉक्टर कहाँ हैं?",
    },
  },
  {
    id: "need-help",
    englishGloss: "I need help.",
    translations: {
      mr: "मला मदत हवी आहे.",
      hi: "मुझे मदद चाहिए।",
    },
  },
  {
    id: "give-form",
    englishGloss: "Please give me a form.",
    translations: {
      mr: "कृपया मला फॉर्म द्या.",
      hi: "कृपया मुझे एक फॉर्म दीजिए।",
    },
  },
  {
    id: "deposit-money",
    englishGloss: "I want to deposit money.",
    translations: {
      mr: "मला पैसे जमा करायचे आहेत.",
      hi: "मुझे पैसे जमा करने हैं।",
    },
  },
];

export function pickDeterministicScenario(seedKey: string): DemoScenario {
  // Deterministic, not random: same input (file name + size, or a fixed live-demo key)
  // always maps to the same sample, per the spec's "deterministic sample results" requirement.
  let hash = 0;
  for (let i = 0; i < seedKey.length; i++) {
    hash = (hash * 31 + seedKey.charCodeAt(i)) >>> 0;
  }
  return DEMO_SCENARIOS[hash % DEMO_SCENARIOS.length];
}
