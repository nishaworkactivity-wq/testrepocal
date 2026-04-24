"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, History, Trash2, Clock } from "lucide-react";

interface HistoryItem {
  query: string;
  result: string;
  timestamp: number;
}

interface HistorySidebarProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
  onSelect: (query: string) => void;
  onClear: () => void;
}

export const HistorySidebar: React.FC<HistorySidebarProps> = ({
  isOpen,
  onClose,
  history,
  onSelect,
  onClear,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-sm bg-white dark:bg-zinc-950 shadow-2xl z-50 flex flex-col border-l border-zinc-200 dark:border-zinc-800"
          >
            <div className="p-6 flex items-center justify-between border-b border-zinc-100 dark:border-zinc-900">
              <div className="flex items-center gap-2 font-semibold text-zinc-900 dark:text-white">
                <History className="h-5 w-5 text-indigo-500" />
                <span>Calculation History</span>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-full transition-colors"
              >
                <X className="h-5 w-5 text-zinc-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {history.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-zinc-400 opacity-60">
                  <Clock className="h-12 w-12 mb-4 stroke-1" />
                  <p>No history yet</p>
                </div>
              ) : (
                history.map((item, idx) => (
                  <motion.button
                    key={item.timestamp}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => {
                      onSelect(item.query);
                      onClose();
                    }}
                    className="w-full text-left p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800 hover:border-indigo-500/50 transition-all group"
                  >
                    <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-1 line-clamp-2">
                      {item.query}
                    </div>
                    <div className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                      {item.result}
                    </div>
                    <div className="mt-2 text-[10px] uppercase tracking-wider text-zinc-400 font-semibold">
                      {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </motion.button>
                ))
              )}
            </div>

            {history.length > 0 && (
              <div className="p-4 border-t border-zinc-100 dark:border-zinc-900">
                <button
                  onClick={onClear}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors text-sm font-semibold"
                >
                  <Trash2 className="h-4 w-4" />
                  Clear History
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
