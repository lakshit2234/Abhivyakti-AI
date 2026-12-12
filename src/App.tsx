import { Routes, Route } from "react-router-dom";
import { AppHeader } from "./components/AppHeader";
import { HomePage } from "./pages/HomePage";
import { LiveTranslationPage } from "./pages/LiveTranslationPage";
import { UploadTranslationPage } from "./pages/UploadTranslationPage";
import { CounterPage } from "./pages/CounterPage";
import { HelpPage } from "./pages/HelpPage";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="flex min-h-dvh flex-col bg-sand-50">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-sand-50"
      >
        Skip to main content
      </a>
      <AppHeader />
      <main id="main-content" className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/live" element={<LiveTranslationPage />} />
          <Route path="/upload" element={<UploadTranslationPage />} />
          <Route path="/counter" element={<CounterPage />} />
          <Route path="/help" element={<HelpPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
