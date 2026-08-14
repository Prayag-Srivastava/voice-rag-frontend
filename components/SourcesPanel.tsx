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

  const typeColors: Record<string, string> = {
    vector: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    bm25: "bg-green-500/20 text-green-300 border-green-500/30",
    hybrid: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  };

  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <FileText className="w-5 h-5 text-blue-400" />
        <h3 className="font-semibold gradient-text">
          Retrieved Sources ({sources.length})
        </h3>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {sources.map((source, i) => (
          <div
            key={i}
            className="p-3 bg-black/30 border border-gray-800 rounded-lg cursor-pointer hover:border-gray-600 transition-colors"
            onClick={() => setExpanded(expanded === i ? null : i)}
          >
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              {source.tournament_rank && (
                <div className="flex items-center gap-1 px-2 py-0.5 bg-yellow-500/20 border border-yellow-500/30 rounded text-xs text-yellow-300">
                  <Trophy className="w-3 h-3" />#{source.tournament_rank}
                </div>
              )}
              <span
                className={`px-2 py-0.5 text-xs rounded border ${
                  typeColors[source.retrieval_type] || typeColors.vector
                }`}
              >
                {source.retrieval_type.toUpperCase()}
              </span>
              <span className="text-xs text-gray-400 font-mono">
                {source.strategy}
              </span>
              <span className="ml-auto text-xs font-mono text-gray-500">
                {(source.score * 100).toFixed(1)}%
              </span>
            </div>

            <div className="text-sm text-gray-300 leading-relaxed">
              {expanded === i ? source.full_text : source.text}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}