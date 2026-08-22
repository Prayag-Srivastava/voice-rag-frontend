"use client";
import { Source } from "@/lib/api";
import { FileText, Trophy } from "lucide-react";
import { useState } from "react";

interface Props {
  sources?: Source[];
}

export default function SourcesPanel({ sources }: Props) {
  const [expanded, setExpanded] = useState<number | null>(null);
  if (!sources || sources.length === 0) return null;

  const typeStyles: Record<string, string> = {
    vector: "bg-indigo-500/10 text-indigo-300 border-indigo-500/30",
    bm25: "bg-green-500/10 text-green-300 border-green-500/30",
    hybrid: "bg-purple-500/10 text-purple-300 border-purple-500/30",
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-2 mb-4">
        <FileText className="w-4 h-4 text-indigo-400" />
        <h3 className="font-semibold text-sm gradient-text">
          Sources
        </h3>
        <span className="badge ml-auto bg-zinc-800 text-zinc-400 border border-zinc-700">
          {sources.length} retrieved
        </span>
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {sources.map((source, i) => (
          <div
            key={i}
            className="p-3 bg-zinc-900/40 border border-zinc-800 rounded-lg cursor-pointer hover:border-zinc-700 transition-all"
            onClick={() => setExpanded(expanded === i ? null : i)}
          >
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              {source.tournament_rank && (
                <div className="badge bg-yellow-500/10 border border-yellow-500/30 text-yellow-300">
                  <Trophy className="w-3 h-3" />#{source.tournament_rank}
                </div>
              )}
              <span
                className={`badge border ${typeStyles[source.retrieval_type] || typeStyles.vector
                  }`}
              >
                {source.retrieval_type}
              </span>
              <span className="text-[11px] text-zinc-500 font-mono">
                {source.strategy}
              </span>
              <span className="ml-auto text-xs font-mono text-zinc-400 metric-value">
                {(source.score * 100).toFixed(1)}%
              </span>
            </div>

            <div className="text-xs text-zinc-300 leading-relaxed">
              {expanded === i ? source.full_text : source.text}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}