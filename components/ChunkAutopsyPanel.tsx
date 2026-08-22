"use client";
import { ChunkAutopsy } from "@/lib/api";
import { Microscope, HelpCircle, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { useState } from "react";

interface Props {
  autopsy?: ChunkAutopsy;
}

export default function ChunkAutopsyPanel({ autopsy }: Props) {
  const [selected, setSelected] = useState(0);

  if (!autopsy || !autopsy.autopsies?.length) return null;

  const current = autopsy.autopsies[selected] || autopsy.autopsies[0];

  return (
    <div className="glass-card-interactive p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center">
            <Microscope className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
              Chunk Autopsy & Explainability
            </h3>
            <span className="text-xs text-slate-400">Token-Level Retrieval Contribution Weights</span>
          </div>
        </div>

        <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300">
          Integrated Explainability
        </span>
      </div>

      {/* Chunk Selector Tabs */}
      <div className="flex gap-2 border-b border-slate-800 pb-3 overflow-x-auto">
        {autopsy.autopsies.map((c, i) => (
          <button
            key={i}
            onClick={() => setSelected(i)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-all whitespace-nowrap ${
              selected === i
                ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                : "bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
            }`}
          >
            Chunk {i + 1} ({c.chunk_strategy || "Strategy"})
          </button>
        ))}
      </div>

      {/* Highlighted Token Viewer Box */}
      <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 max-h-56 overflow-y-auto text-sm leading-relaxed font-sans">
        {current.highlighted_tokens.map((token, i) => (
          <span
            key={i}
            className={
              token.highlighted
                ? "bg-amber-400/20 text-amber-200 px-1.5 py-0.5 rounded font-semibold border border-amber-400/40 mx-0.5 shadow-sm inline-block"
                : "text-slate-400"
            }
            title={
              token.highlighted
                ? `Contribution Weight: +${token.contribution.toFixed(4)}`
                : ""
            }
          >
            {token.word}{" "}
          </span>
        ))}
      </div>

      {/* Top Contributing Words Pills */}
      <div>
        <div className="text-xs text-slate-400 mb-2 font-medium">
          Top Token Contribution Breakdown:
        </div>
        <div className="flex flex-wrap gap-2">
          {current.top_contributing_words.slice(0, 8).map((w, i) => (
            <div
              key={i}
              className={`px-2.5 py-1 text-xs rounded-lg font-mono flex items-center gap-1 border ${
                w.is_positive
                  ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
                  : "bg-rose-500/10 text-rose-300 border-rose-500/30"
              }`}
            >
              {w.is_positive ? (
                <ArrowUpRight className="w-3 h-3 text-emerald-400" />
              ) : (
                <ArrowDownRight className="w-3 h-3 text-rose-400" />
              )}
              <span className="font-semibold">{w.word}:</span>
              <span>
                {w.contribution > 0 ? "+" : ""}
                {w.contribution.toFixed(3)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}