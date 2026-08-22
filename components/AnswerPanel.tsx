"use client";
import { QueryResponse } from "@/lib/api";
import { CheckCircle, AlertTriangle, Sparkles } from "lucide-react";

interface Props {
  response: QueryResponse | null;
}

export default function AnswerPanel({ response }: Props) {
  if (!response) return null;

  if (!response.success) {
    return (
      <div className="glass-card p-6 border-red-500/30">
        <div className="flex items-start gap-3">
          <div className="text-3xl">{response.emoji || "❌"}</div>
          <div>
            <div className="text-red-300 font-semibold mb-2 text-sm">
              Blocked: {response.blocked_by || "Error"}
            </div>
            <div className="text-zinc-300 text-sm">{response.message}</div>
          </div>
        </div>
      </div>
    );
  }

  const confidenceStyles: Record<string, string> = {
    high: "bg-green-500/10 text-green-300 border-green-500/30",
    medium: "bg-yellow-500/10 text-yellow-300 border-yellow-500/30",
    low: "bg-red-500/10 text-red-300 border-red-500/30",
  };

  const conf = response.confidence || "medium";
  const groundingPct = ((response.grounding_score || 0) * 100).toFixed(0);

  return (
    <div className="glass-card p-6">
      {response.transcript && (
        <div className="mb-4 pb-4 border-b border-zinc-800">
          <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">
            Transcript
          </div>
          <div className="text-sm text-zinc-300 italic">
            "{response.transcript}"
          </div>
        </div>
      )}

      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-4 h-4 text-indigo-400" />
        <span className="text-sm font-semibold gradient-text">Answer</span>
        <span
          className={`badge ml-auto border ${confidenceStyles[conf]}`}
        >
          {conf}
        </span>
        {response.mode && (
          <span className="badge bg-zinc-800 text-zinc-400 border border-zinc-700">
            {response.mode}
          </span>
        )}
      </div>

      <div className="text-zinc-100 leading-relaxed text-[15px] mb-5">
        {response.answer}
      </div>

      {response.hallucination_warning && (
        <div className="flex items-start gap-2 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg mb-4">
          <AlertTriangle className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
          <div className="text-xs text-yellow-300">
            Answer may not be fully grounded. Verify independently.
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-800">
        <div>
          <div className="text-xs text-zinc-500 mb-2">Grounding</div>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                style={{ width: `${groundingPct}%` }}
              />
            </div>
            <span className="text-xs font-mono text-zinc-300 metric-value">
              {groundingPct}%
            </span>
          </div>
        </div>

        <div>
          <div className="text-xs text-zinc-500 mb-2">Latency</div>
          <div className="text-sm font-mono text-indigo-400 metric-value">
            {response.latency?.total_ms?.toFixed(0) || 0} ms
          </div>
        </div>
      </div>
    </div>
  );
}