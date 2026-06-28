import React from "react";
import { X, History, Trash2, Calendar, FileText, ChevronRight } from "lucide-react";

export default function HistorySidebar({ isOpen, onClose, reports, onLoadReport, onDeleteReport }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-80 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col animate-slide-in">
      {/* Header */}
      <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <History className="h-4.5 w-4.5 text-indigo-500" />
          <h3 className="font-bold text-sm font-display text-slate-950 dark:text-white">Report History</h3>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
        >
          <X className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {reports.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-4">
            <History className="h-8 w-8 text-slate-350 dark:text-slate-600 mb-2 stroke-[1.5]" />
            <p className="text-xs font-semibold text-slate-550 dark:text-slate-400">No reports saved yet</p>
            <p className="text-[10px] text-slate-400 mt-1 max-w-[200px] leading-relaxed">
              When you generate a career blueprint, it will be automatically saved here for future reference.
            </p>
          </div>
        ) : (
          reports.map((item) => {
            const dateStr = new Date(item.date).toLocaleDateString(undefined, {
              month: "short",
              day: "numeric",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit"
            });
            return (
              <div 
                key={item.id} 
                className="group relative p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 hover:border-indigo-500/20 dark:hover:border-indigo-500/20 transition-all flex items-start justify-between gap-2"
              >
                <button
                  onClick={() => {
                    onLoadReport(item);
                    onClose();
                  }}
                  className="flex-1 text-left cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-1.5 text-slate-450 dark:text-slate-500 text-[10px]">
                    <Calendar className="h-3 w-3" />
                    <span>{dateStr}</span>
                  </div>
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white truncate mt-1">
                    {item.profile.name}
                  </h4>
                  <p className="text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold truncate">
                    {item.profile.dreamCareer}
                  </p>
                </button>

                <div className="flex items-center gap-1 shrink-0 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => onDeleteReport(item.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-500/10 dark:hover:bg-red-500/20 cursor-pointer transition-colors"
                    title="Delete report"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      onLoadReport(item);
                      onClose();
                    }}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-650 hover:bg-indigo-500/10 dark:hover:bg-indigo-500/20 cursor-pointer transition-colors"
                    title="Open report"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
