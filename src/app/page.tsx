"use client";

import React, { useState, useEffect } from "react";
import { CalculatorInput } from "@/components/CalculatorInput";
import { ResultCard } from "@/components/ResultCard";
import { ThemeToggle } from "@/components/ThemeToggle";
import { HistorySidebar } from "@/components/HistorySidebar";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, History as HistoryIcon, Zap, Command, Layers } from "lucide-react";

interface HistoryItem {
  query: string;
  result: string;
  timestamp: number;
}

interface CalcResult {
  result: string;
  steps: string;
  suggestions: string[];
  plotEquation?: string;
  type?: string;
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<CalcResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Load history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem("aura_history");
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory) as HistoryItem[];
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setHistory((prev) => (JSON.stringify(prev) !== JSON.stringify(parsed) ? parsed : prev));
      } catch (e) {
        console.error("Failed to load history", e);
      }
    }
  }, []);

  // Save history to localStorage
  const addToHistory = (newQuery: string, newResult: string) => {
    const newItem: HistoryItem = {
      query: newQuery,
      result: newResult,
      timestamp: Date.now(),
    };
    const updatedHistory = [newItem, ...history].slice(0, 20); // Keep last 20
    setHistory(updatedHistory);
    localStorage.setItem("aura_history", JSON.stringify(updatedHistory));
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem("aura_history");
  };

  const handleCalculate = async (inputQuery?: string) => {
    const activeQuery = inputQuery || query;
    if (!activeQuery.trim()) return;

    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/calc", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: activeQuery }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to process calculation");
      }

      setResult(data);
      if (inputQuery) setQuery(inputQuery);
      
      // Add to history if successful
      if (data.result) {
        addToHistory(activeQuery, data.result);
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred";
      setError(errorMessage);
      setResult(null);
    } finally {
      setIsLoading(false);
    }
  };

  const examplePrompts = [
    "Split $450 with 15% tip between 4 people",
    "Plot y = sin(x) * x",
    "EMI for $50,000 at 7.5% for 5 years",
    "Convert 25 Celsius to Fahrenheit",
    "Solve 2x + 5 = 15",
    "Area of triangle with base 10 and height 5"
  ];

  return (
    <main className="min-h-screen bg-background relative overflow-hidden flex flex-col items-center">
      <ThemeToggle />
      
      {/* Background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-30 dark:opacity-50">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-500/20 blur-[120px] rounded-full animate-float" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-500/20 blur-[120px] rounded-full animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 pt-20 pb-32 flex flex-col items-center">
        {/* Navigation / Header Actions */}
        <div className="absolute top-8 right-20 flex gap-2">
          <button
            onClick={() => setIsHistoryOpen(true)}
            className="p-3 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 rounded-2xl hover:border-indigo-500 transition-all group"
            title="History"
          >
            <HistoryIcon className="h-5 w-5 text-zinc-500 group-hover:text-indigo-500 transition-colors" />
          </button>
        </div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-2xl text-xs font-bold uppercase tracking-widest mb-8 border border-indigo-100 dark:border-indigo-900/50 shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI Intelligence v2.0</span>
          </motion.div>
          
          <h1 className="text-7xl font-black text-zinc-900 dark:text-white mb-6 tracking-tight leading-tight">
            Meet <span className="text-gradient">Aura.</span>
          </h1>
          <p className="text-xl text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed font-medium">
            The next generation of calculation. Powered by Gemini, designed for speed, and capable of visualizing your thoughts.
          </p>
        </motion.div>

        {/* Input Section */}
        <CalculatorInput
          query={query}
          setQuery={setQuery}
          onSubmit={() => handleCalculate()}
          isLoading={isLoading}
        />

        {/* Example Prompts - Only show if no result and not loading */}
        <AnimatePresence>
          {!result && !isLoading && !error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-12 w-full max-w-3xl"
            >
              <div className="flex items-center gap-3 mb-6 px-2">
                <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
                <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 font-bold">Inspiration</span>
                <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {examplePrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setQuery(prompt);
                      handleCalculate(prompt);
                    }}
                    className="flex items-center gap-3 p-4 bg-white/50 dark:bg-zinc-900/40 hover:bg-white dark:hover:bg-zinc-800/60 border border-zinc-200/60 dark:border-zinc-800/60 rounded-2xl text-sm text-zinc-600 dark:text-zinc-400 transition-all hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/5 group text-left"
                  >
                    <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 group-hover:bg-indigo-500/10 transition-colors">
                      {idx % 2 === 0 ? <Zap className="h-4 w-4 group-hover:text-indigo-500" /> : <Layers className="h-4 w-4 group-hover:text-indigo-500" />}
                    </div>
                    <span className="font-medium">{prompt}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error State */}
        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-12 p-6 glass border-red-500/20 rounded-3xl text-red-600 dark:text-red-400 text-sm flex flex-col items-center gap-3 max-w-lg w-full"
          >
            <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-full">
              <Command className="h-6 w-6" />
            </div>
            <p className="font-semibold text-center">{error}</p>
            <button 
              onClick={() => setError(null)}
              className="mt-2 px-4 py-2 bg-red-100 dark:bg-red-900/30 rounded-xl hover:bg-red-200 transition-colors font-bold text-[10px] uppercase tracking-widest"
            >
              Dismiss
            </button>
          </motion.div>
        )}

        {/* Result Section */}
        <ResultCard 
          data={result} 
          onSuggestionClick={(suggestion) => {
            setQuery(suggestion);
            handleCalculate(suggestion);
          }} 
        />
      </div>

      <HistorySidebar 
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelect={(q) => {
          setQuery(q);
          handleCalculate(q);
        }}
        onClear={handleClearHistory}
      />

      {/* Footer */}
      <footer className="mt-auto py-12 flex flex-col items-center gap-4 opacity-40">
        <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-500">
          <span>Precision</span>
          <div className="w-1 h-1 bg-zinc-400 rounded-full" />
          <span>Intelligence</span>
          <div className="w-1 h-1 bg-zinc-400 rounded-full" />
          <span>Aura</span>
        </div>
        <p className="text-xs font-medium">Built with Next.js & Gemini 1.5 Flash</p>
      </footer>
    </main>
  );
}
