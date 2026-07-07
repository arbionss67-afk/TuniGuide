import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { LandingPage } from "./components/LandingPage";
import { OrientationWizard } from "./components/OrientationWizard";
import { ResultsPage } from "./components/ResultsPage";
import { FilieresPage } from "./components/FilieresPage";
import { ProgramDetailPage } from "./components/ProgramDetailPage";
import { AIAssistantPage } from "./components/AIAssistantPage";
import { DashboardPage } from "./components/DashboardPage";
import { ComparePage } from "./components/ComparePage";
import { AuthModal } from "./components/AuthModal";
import { useTheme } from "./hooks/useTheme";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppContent() {
  useTheme();

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/orient" element={<OrientationWizard />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/filieres" element={<FilieresPage />} />
          <Route path="/filiere/:code" element={<ProgramDetailPage />} />
          <Route path="/assistant" element={<AIAssistantPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/login" element={<AuthModal mode="login" />} />
          <Route path="/signup" element={<AuthModal mode="signup" />} />
          <Route path="*" element={<LandingPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppContent />
    </BrowserRouter>
  );
}