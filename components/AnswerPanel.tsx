"use client";
import { QueryResponse } from "@/lib/api";
import { CheckCircle, AlertTriangle, Info } from "lucide-react";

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
            <div className="text-red-300 font-semibold mb-2">
              Blocked: {response.blocked_by || "Error"}
            </div>
            <div className="text-gray-300">{response.message}</div>
          </div>
        </div>
      </div>
    );
  }

  const confidenceColor: Record<string, string> = {
    high: "text-green-400 bg-green-400/10 border-green-400/30",
    medium: "text-yellow-400 bg-yellow-400/10 border-yellow-400/30",
    low: "text-red-400 bg-red-400/10 border-red-400/30",
  };

  const conf = response.confidence || "medium";
  const groundingPct = ((response.grounding_score || 0) * 100).toFixed(0);

  return (
    <div className="glass-card p-6">
      {response.transcript && (
        <div className="mb-4 pb-4 border-b border-gray-800">
          <div className="text-xs text-gray-500 uppercase mb-1">
            Transcript
          </div>
          <div className="text-sm text-gray-300 italic">
            "{response.transcript}"
          </div>
        </div>
      )}

      <div className="flex items-center gap-2 mb-3">
        <CheckCircle className="w-5 h-5 text-green-400" />
        <span className="text-lg font-semibold gradient-text">Answer</span>
        <span
          className={`ml-auto px-2 py-1 text-xs rounded border ${confidenceColor[conf]}`}
        >
          {conf.toUpperCase()} CONFIDENCE
        </span>
      </div>

      <div className="text-gray-100 leading-relaxed mb-4">
        {response.answer}
      </div>

      {response.hallucination_warning && (
        <div className="flex items-start gap-2 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg mb-4">
          <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0" />
          <div className="text-sm text-yellow-300">
            Answer may not be fully grounded in retrieved sources. Verify
            independently.
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-800">
        <div>
          <div className="text-xs text-gray-500 mb-1">Grounding Score</div>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                style={{ width: `${groundingPct}%` }}
              />
            </div>
            <span className="text-sm font-mono text-gray-300">
              {groundingPct}%
            </span>
          </div>
        </div>

        <div>
          <div className="text-xs text-gray-500 mb-1">Total Latency</div>
          <div className="text-sm font-mono text-blue-400">
            {response.latency?.total_ms?.toFixed(0) || 0} ms
          </div>
        </div>
      </div>
    </div>
  );
}