import React, { useState, useEffect } from "react";
import { 
  Sparkles, Key, History, AlertCircle, RefreshCw, Moon, Sun, 
  Terminal, ShieldCheck, HelpCircle, GraduationCap, Compass
} from "lucide-react";
import ProfileForm from "./components/ProfileForm";
import ReportDashboard from "./components/ReportDashboard";
import ApiKeyModal from "./components/ApiKeyModal";
import HistorySidebar from "./components/HistorySidebar";
import ThemeToggle from "./components/ThemeToggle";
import { generateCareerReport } from "./services/gemini";
import "./App.css";

export default function App() {
  // Theme management (default to dark for the wowed premium look)
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("career_coach_theme");
    return saved || "dark";
  });

  // API Key & Mock Mode management
  const [apiKey, setApiKey] = useState(() => localStorage.getItem("career_coach_api_key") || "");
  const [mockMode, setMockMode] = useState(() => {
    const saved = localStorage.getItem("career_coach_mock_mode");
    return saved === null ? true : saved === "true";
  });

  // History list
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem("career_coach_history");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Active Report state
  const [activeReport, setActiveReport] = useState(null);
  const [activeProfile, setActiveProfile] = useState(null);

  // App statuses
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0); // For dynamic thinking animation messages
  const [error, setError] = useState("");
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);

  // Apply theme class to document element
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("career_coach_theme", theme);
  }, [theme]);

  // Persist mockMode settings
  useEffect(() => {
    localStorage.setItem("career_coach_mock_mode", mockMode);
  }, [mockMode]);

  // Save API Key
  const handleSaveApiKey = (key) => {
    setApiKey(key);
    if (key) {
      localStorage.setItem("career_coach_api_key", key);
      // Automatically disable mock mode if they enter an API key, unless they want to keep it
      setMockMode(false);
    } else {
      localStorage.removeItem("career_coach_api_key");
      setMockMode(true);
    }
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  // Thinking animation cycle messages
  useEffect(() => {
    let interval;
    if (loading) {
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev + 1) % 4);
      }, 3500);
    } else {
      setLoadingStep(0);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const loadingMessages = [
    "Analyzing profile strengths & background...",
    "Determining career skill gap requirements...",
    "Structuring month-by-month learning milestones...",
    "Formulating resume optimizations and action plan..."
  ];

  // Generate Report
  const handleGenerateReport = async (profile) => {
    setLoading(true);
    setError("");
    setActiveReport(null);
    setActiveProfile(profile);

    try {
      // If we aren't in mockMode and have no key, throw error
      if (!mockMode && !apiKey) {
        throw new Error("Google Gemini API Key is missing. Please set your API key or enable Mock Mode.");
      }

      const keyToUse = mockMode ? "" : apiKey;
      const report = await generateCareerReport(profile, keyToUse);
      
      setActiveReport(report);

      // Save report in history list
      const historyItem = {
        id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
        date: new Date().toISOString(),
        profile,
        reportData: report
      };

      const updatedHistory = [historyItem, ...history];
      setHistory(updatedHistory);
      localStorage.setItem("career_coach_history", JSON.stringify(updatedHistory));
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to generate career report. Please check your network connection or API Key.");
    } finally {
      setLoading(false);
    }
  };

  // Load a report from history
  const handleLoadReport = (item) => {
    setActiveProfile(item.profile);
    setActiveReport(item.reportData);
    setError("");
  };

  // Delete a report from history
  const handleDeleteReport = (id) => {
    const updatedHistory = history.filter((item) => item.id !== id);
    setHistory(updatedHistory);
    localStorage.setItem("career_coach_history", JSON.stringify(updatedHistory));
    
    // Clear active if we deleted the currently active report
    if (activeReport && history.find(h => h.id === id)?.reportData === activeReport) {
      setActiveReport(null);
      setActiveProfile(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0f172a] dark:text-slate-100 transition-colors duration-300 relative flex flex-col">
      
      {/* Dynamic Background Glows (Vibrant Aesthetics) */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] -translate-x-1/2 pointer-events-none dark:bg-indigo-500/5 animate-glow"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] translate-x-1/2 pointer-events-none dark:bg-purple-500/5"></div>

      {/* App Header */}
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => { setActiveReport(null); setActiveProfile(null); }}>
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/20">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-base font-extrabold font-display leading-tight tracking-tight text-slate-950 dark:text-white">
                Career<span className="text-indigo-600 dark:text-indigo-400">Coach</span>
              </h1>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                AI Career Coach & Blueprint Builder
              </p>
            </div>
          </div>

          {/* Navigation Control buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsHistoryOpen(true)}
              className="px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <History className="h-4 w-4" />
              <span className="hidden sm:inline">History</span>
              {history.length > 0 && (
                <span className="h-4.5 w-4.5 bg-indigo-600 text-white font-bold text-[9px] rounded-full flex items-center justify-center shrink-0">
                  {history.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsApiKeyModalOpen(true)}
              className={`px-3 py-2 text-xs font-semibold rounded-xl border transition-all flex items-center gap-1.5 cursor-pointer ${
                apiKey 
                  ? "border-green-500/30 bg-green-500/10 text-green-700 dark:text-green-400" 
                  : "border-slate-200 dark:border-slate-850 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              <Key className="h-4 w-4" />
              <span className="hidden sm:inline">{apiKey ? "API Key Set" : "API Key"}</span>
            </button>

            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-8 relative z-10 flex flex-col items-center justify-center">
        
        {/* Loading State overlay/card */}
        {loading && (
          <div className="w-full max-w-md glass-card rounded-3xl p-8 text-center flex flex-col items-center justify-center gap-6 animate-pulse-slow">
            <div className="relative">
              {/* Spinning glow ring */}
              <div className="absolute inset-0 rounded-full border-4 border-indigo-500/10 border-t-indigo-600 animate-spin w-16 h-16 m-auto"></div>
              <div className="h-16 w-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 animate-bounce">
                <Sparkles className="h-8 w-8" />
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="font-bold text-md font-display text-slate-950 dark:text-white">Consulting AI Career Coach...</h3>
              <div className="h-5 overflow-hidden">
                <p className="text-xs text-slate-500 dark:text-slate-400 animate-fade-in font-medium" key={loadingStep}>
                  {loadingMessages[loadingStep]}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Error Notification */}
        {error && !loading && (
          <div className="w-full max-w-md p-5 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-800 dark:text-red-400 text-center flex flex-col items-center justify-center gap-3 mb-6">
            <AlertCircle className="h-8 w-8 text-red-500" />
            <div>
              <p className="font-bold text-sm">Generation Error</p>
              <p className="text-xs mt-1 leading-relaxed opacity-90">{error}</p>
            </div>
            <button
              onClick={() => handleGenerateReport(activeProfile)}
              className="mt-2 px-4 py-2 bg-red-650 hover:bg-red-500 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-md transition-all"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Retry
            </button>
          </div>
        )}

        {/* Dashboard Display Mode */}
        {activeReport && !loading && (
          <ReportDashboard 
            reportData={activeReport} 
            profile={activeProfile} 
            theme={theme}
            onBack={() => {
              setActiveReport(null);
              setActiveProfile(null);
            }} 
          />
        )}

        {/* Form Entry Mode */}
        {!activeReport && !loading && (
          <div className="w-full">
            {/* Title Hero */}
            <div className="text-center mb-8 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/10 text-indigo-650 dark:text-indigo-400 text-[10px] font-bold tracking-wider uppercase rounded-full">
                <Sparkles className="h-3.5 w-3.5" />
                Empowered Career Navigation
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight leading-none text-slate-950 dark:text-white">
                Unlock Your Next Career Milestone
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
                Provide your skills and target role, and our Gemini-powered advisor will analyze gaps, suggest projects, restructure your resume, and map a 30-day roadmap.
              </p>
            </div>

            <ProfileForm 
              onSubmit={handleGenerateReport}
              loading={loading}
              hasApiKey={!!apiKey}
              mockMode={mockMode}
              onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
            />
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="w-full py-4 border-t border-slate-200/50 dark:border-slate-800/50 text-center text-[10px] text-slate-450 dark:text-slate-500">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} Career Coach. Built with Google Gemini API & React.</p>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-brand-600" />
              Secure local processing
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Terminal className="h-3.5 w-3.5 text-indigo-500" />
              {mockMode ? "Mock Mode Enabled" : "Connected to Gemini"}
            </span>
          </div>
        </div>
      </footer>

      {/* API Key Modal Dialog */}
      <ApiKeyModal 
        isOpen={isApiKeyModalOpen} 
        onClose={() => setIsApiKeyModalOpen(false)}
        apiKey={apiKey}
        saveApiKey={handleSaveApiKey}
        mockMode={mockMode}
        setMockMode={setMockMode}
      />

      {/* Past Reports History Sidebar */}
      <HistorySidebar 
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        reports={history}
        onLoadReport={handleLoadReport}
        onDeleteReport={handleDeleteReport}
      />

    </div>
  );
}
