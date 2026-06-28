import React, { useState } from "react";
import { Key, Eye, EyeOff, Info, Check, HelpCircle } from "lucide-react";

export default function ApiKeyModal({ isOpen, onClose, apiKey, saveApiKey, mockMode, setMockMode }) {
  const [keyInput, setKeyInput] = useState(apiKey || "");
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    saveApiKey(keyInput.trim());
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-6 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
        
        <h3 className="text-xl font-bold font-display text-slate-950 dark:text-white flex items-center gap-2 mt-2">
          <Key className="h-5 w-5 text-indigo-500" />
          Google Gemini API Key
        </h3>
        
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
          To generate highly personalized reports in real-time, configure your Google Gemini API Key. Your key is stored safely locally in your browser.
        </p>

        <form onSubmit={handleSave} className="space-y-4 mt-4">
          <div className="relative">
            <input
              type={showKey ? "text" : "password"}
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full pl-3 pr-10 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 text-sm transition-all"
            />
            <button
              type="button"
              onClick={() => setShowKey(!showKey)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
            >
              {showKey ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
            </button>
          </div>

          <div className="flex items-center justify-between p-3 bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100/50 dark:border-indigo-950/40 rounded-xl text-xs text-indigo-700 dark:text-indigo-300">
            <div className="flex items-center gap-1.5">
              <Info className="h-4 w-4 shrink-0" />
              <span>Get a free API key at </span>
              <a
                href="https://aistudio.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline hover:text-indigo-800 dark:hover:text-indigo-200 transition-colors"
              >
                Google AI Studio
              </a>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={mockMode}
                  onChange={(e) => setMockMode(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-slate-200 dark:bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-500"></div>
              </label>
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300 flex items-center gap-1 select-none">
                Use Mock Mode
                <span className="group relative">
                  <HelpCircle className="h-3.5 w-3.5 text-slate-400 hover:text-slate-500 cursor-help" />
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block w-48 p-2 bg-slate-950 text-white text-[10px] rounded shadow-md leading-normal text-center z-10">
                    Generates realistic reports offline without calling the Gemini API. Perfect for previewing the app features.
                  </span>
                </span>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-xl transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl shadow-md shadow-indigo-600/10 transition-all flex items-center gap-1 cursor-pointer"
              >
                {saved ? <Check className="h-3.5 w-3.5" /> : null}
                {saved ? "Saved!" : "Save Changes"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
