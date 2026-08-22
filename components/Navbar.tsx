"use client";
import { useState } from "react";
import { Sparkles, Zap, ShieldCheck, Layers, FileText, CheckCircle2, ChevronDown, ChevronUp, Cpu, Gauge } from "lucide-react";

interface NavbarProps {
  fastMode: boolean;
  setFastMode: (val: boolean) => void;
}

export default function Navbar({ fastMode, setFastMode }: NavbarProps) {
  const [showTaskSpecs, setShowTaskSpecs] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#07090e]/80 backdrop-blur-xl transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo & Task Tagline */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-400 p-[1px] shadow-lg shadow-indigo-500/20">
              <div className="w-full h-full bg-[#0b0e17] rounded-[15px] flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-cyan-400 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                  Voice RAG <span className="gradient-text">Intelligence</span>
                </h1>
                <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300">
                  v2.0 HH Goa
                </span>
              </div>
              <p className="text-xs text-slate-400 flex items-center gap-2">
                <span>MSMARCO-XI Dataset</span>
                <span className="text-slate-600">•</span>
                <span className="text-cyan-400 font-mono font-medium">#RAGInGoa</span>
              </p>
            </div>
          </div>

          {/* Right Action Bar */}
          <div className="flex items-center gap-3">
            {/* Task Requirement Specs Modal Toggle */}
            <button
              onClick={() => setShowTaskSpecs(!showTaskSpecs)}
              className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800/60 border border-slate-700/60 hover:border-slate-500 text-xs font-medium text-slate-200 transition-all hover:bg-slate-800"
            >
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>Task Specs & Compliance</span>
              {showTaskSpecs ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>

            {/* Fast Mode Toggle */}
            <label className="flex items-center gap-2 cursor-pointer px-3.5 py-2 rounded-xl bg-indigo-950/40 border border-indigo-500/30 hover:border-indigo-500/60 transition-all select-none">
              <Zap className={`w-4 h-4 ${fastMode ? "text-amber-400 fill-amber-400/20" : "text-slate-400"}`} />
              <div className="text-xs font-medium">
                <span className="hidden sm:inline text-slate-300">Target: </span>
                <span className={fastMode ? "text-amber-400 font-semibold" : "text-indigo-300"}>
                  {fastMode ? "< 200ms Fast" : "Deep Analysis"}
                </span>
              </div>
              <input
                type="checkbox"
                checked={fastMode}
                onChange={(e) => setFastMode(e.target.checked)}
                className="sr-only"
              />
              <div className={`w-8 h-4 rounded-full transition-colors relative ${fastMode ? "bg-amber-500" : "bg-slate-700"}`}>
                <div className={`w-3 h-3 rounded-full bg-white absolute top-0.5 transition-transform ${fastMode ? "left-[18px]" : "left-0.5"}`} />
              </div>
            </label>
          </div>
        </div>

        {/* Expandable Task Compliance Banner */}
        {showTaskSpecs && (
          <div className="py-4 mb-4 border-t border-slate-800/80 animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="p-4 rounded-2xl bg-indigo-950/20 border border-indigo-500/20 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-200">1. Speech-to-Text:</span>
                  <p className="text-slate-400 mt-0.5">Sarvam AI integration with multi-lingual audio transcription & acoustic feature extraction.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-200">2. Vast Chunking (5 Strategies):</span>
                  <p className="text-slate-400 mt-0.5">Semantic, Fixed, Metadata-aware, Overlap & Tournament hybrid reranking.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-200">3. Latency Target & Analytics:</span>
                  <p className="text-slate-400 mt-0.5">Engineered for &lt;200ms output with real-time P50, P70, P90, P100 telemetry tracking.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-200">4. Model Harness:</span>
                  <p className="text-slate-400 mt-0.5">Structured orchestration with automated retries, tool calls & structured schema validation.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-200">5. Guardrails & Security:</span>
                  <p className="text-slate-400 mt-0.5">Off-topic filters, toxic/unsafe query blocks, hallucination detection & adversarial checks.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-200">6. Dataset & Submission:</span>
                  <p className="text-slate-400 mt-0.5">Indexed on ai4bharat/MSMARCO-XI with full multi-platform submission readiness.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
