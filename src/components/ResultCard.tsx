"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, Sparkles, ArrowRight, BrainCircuit } from "lucide-react";
import { GraphView } from "./GraphView";

interface ResultData {
  result: string;
  steps: string;
  suggestions: string[];
  plotEquation?: string;
  type?: string;
}

interface ResultCardProps {
  data: ResultData | null;
  onSuggestionClick: (suggestion: string) => void;
}

export const ResultCard: React.FC<ResultCardProps> = ({ data, onSuggestionClick }) => {
  const [copied, setCopied] = React.useState(false);

  const copyToClipboard = () => {
    if (data?.result) {
      navigator.clipboard.writeText(data.result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!data) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 30 }}
        className="w-full max-w-3xl mx-auto mt-12 glass dark:glass rounded-[2.5rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] dark:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] border-zinc-200/50 dark:border-zinc-800/50"
      >
        <div className="p-8 md:p-12">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-2.5 px-4 py-2 bg-indigo-500/10 rounded-2xl text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-widest text-[10px]">
              <BrainCircuit className="h-4 w-4" />
              <span>{data.type || "Analysis"}</span>
            </div>
            <button
              onClick={copyToClipboard}
              className="p-3 bg-zinc-50 dark:bg-zinc-900 rounded-2xl hover:bg-indigo-500/10 hover:text-indigo-500 transition-all text-zinc-400 active:scale-90"
              title="Copy result"
            >
              {copied ? <Check className="h-5 w-5 text-green-500" /> : <Copy className="h-5 w-5" />}
            </button>
          </div>

          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-black mb-10 text-zinc-900 dark:text-white tracking-tight leading-none"
          >
            {data.result}
          </motion.h2>

          <div className="space-y-8">
            {data.plotEquation && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
              >
                <GraphView equation={data.plotEquation} />
              </motion.div>
            )}

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="p-6 md:p-8 bg-zinc-50/50 dark:bg-zinc-900/30 rounded-3xl border border-zinc-100 dark:border-zinc-800/50"
            >
              <h3 className="text-xs font-bold text-zinc-400 dark:text-zinc-500 mb-4 uppercase tracking-[0.2em] flex items-center gap-2">
                <Sparkles className="h-3 w-3" />
                Step-by-step logic
              </h3>
              <div className="text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium prose dark:prose-invert max-w-none">
                {data.steps}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="pt-4"
            >
              <h3 className="text-xs font-bold text-zinc-400 dark:text-zinc-500 mb-5 uppercase tracking-[0.2em]">Next questions</h3>
              <div className="flex flex-wrap gap-3">
                {data.suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => onSuggestionClick(suggestion)}
                    className="flex items-center gap-2 px-5 py-3 bg-white dark:bg-zinc-900/50 text-zinc-600 dark:text-zinc-400 rounded-2xl text-sm font-semibold hover:border-indigo-500 border border-zinc-200 dark:border-zinc-800 transition-all hover:shadow-lg hover:shadow-indigo-500/5 group active:scale-95"
                  >
                    <span>{suggestion}</span>
                    <ArrowRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-indigo-500" />
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
