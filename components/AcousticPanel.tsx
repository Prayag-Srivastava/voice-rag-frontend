"use client";
import { AcousticAnalysis } from "@/lib/api";
import { Waves, Mic, Sparkles, Activity } from "lucide-react";

interface Props {
  acoustic?: AcousticAnalysis;
}

export default function AcousticPanel({ acoustic }: Props) {
  if (!acoustic || !acoustic.success || !acoustic.acoustic_features) return null;

  const f = acoustic.acoustic_features;

  return (
    <div className="glass-card-interactive p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
            <Waves className="w-4 h-4 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
              Acoustic Intelligence Analysis
            </h3>
            <span className="text-xs text-slate-400">Sarvam STT Voice Modulation & Emotion Extraction</span>
          </div>
        </div>

        <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
          Voice Feature Active
        </span>
      </div>

      {/* Speaking Style Banner */}
      <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/30 flex items-center justify-between">
        <div>
          <span className="text-[11px] text-cyan-400 font-semibold uppercase tracking-wider block">Detected Speaking Style</span>
          <span className="text-lg font-bold text-cyan-100 capitalize">
            {acoustic.speaking_style?.replace(/_/g, " ") || "Natural"}
          </span>
        </div>
        <div className="w-9 h-9 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
          <Sparkles className="w-5 h-5 animate-pulse" />
        </div>
      </div>

      {/* 4 Feature Matrix Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
        <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800 text-center space-y-1">
          <div className="text-slate-400 font-medium">Pace</div>
          <div className="text-sm font-bold text-white capitalize">{f.pace || "Normal"}</div>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800 text-center space-y-1">
          <div className="text-slate-400 font-medium">Energy</div>
          <div className="text-sm font-bold text-white capitalize">{f.energy || "Moderate"}</div>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800 text-center space-y-1">
          <div className="text-slate-400 font-medium">Hesitation</div>
          <div className="text-sm font-bold text-white capitalize">{f.hesitation_level || "Low"}</div>
        </div>

        <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800 text-center space-y-1">
          <div className="text-slate-400 font-medium">Tone</div>
          <div className="text-sm font-bold text-white capitalize">{f.tone || "Neutral"}</div>
        </div>
      </div>

      {/* Retrieval Adaptations */}
      {acoustic.retrieval_modifiers?.reasoning && acoustic.retrieval_modifiers.reasoning.length > 0 && (
        <div className="pt-2">
          <div className="text-xs text-slate-400 mb-2 font-medium">
            Adaptive Pipeline Modifications Triggered:
          </div>
          <div className="space-y-1.5">
            {acoustic.retrieval_modifiers.reasoning.map((r, i) => (
              <div
                key={i}
                className="text-xs p-2.5 rounded-xl bg-indigo-950/30 border border-indigo-500/30 text-indigo-200 flex items-center gap-2"
              >
                <span className="text-indigo-400 font-bold">→</span>
                <span>{r}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}