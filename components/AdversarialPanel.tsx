"use client";
import { Adversarial } from "@/lib/api";
import { Shield, ShieldAlert } from "lucide-react";

interface Props {
  adversarial?: Adversarial;
}

export default function AdversarialPanel({ adversarial }: Props) {
  if (!adversarial) return null;

  const colorMap: Record<string, string> = {
    green: "text-green-400 border-green-400/30 bg-green-400/10",
    yellow: "text-yellow-400 border-yellow-400/30 bg-yellow-400/10",
    red: "text-red-400 border-red-400/30 bg-red-400/10",
  };

  const Icon = adversarial.verdict_color === "green" ? Shield : ShieldAlert;

  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Icon className={`w-5 h-5 ${colorMap[adversarial.verdict_color]?.split(" ")[0]}`} />
        <h3 className="font-semibold gradient-text">Adversarial Test</h3>
      </div>

      <div
        className={`p-4 rounded-lg border ${colorMap[adversarial.verdict_color]} mb-4`}
      >
        <div className="font-bold text-lg mb-1">
          Verdict: {adversarial.verdict}
        </div>
        <div className="text-sm opacity-90">
          {adversarial.verdict_message}
        </div>
      </div>

      <div className="mb-3">
        <div className="flex justify-between text-xs text-gray-400 mb-2">
          <span>Robustness Score</span>
          <span className="font-mono">
            {(adversarial.robustness_score * 100).toFixed(0)}%
          </span>
        </div>
        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
            style={{ width: `${adversarial.robustness_score * 100}%` }}
          />
        </div>
      </div>

      {adversarial.contradicting_chunks.length > 0 && (
        <div>
          <div className="text-xs text-gray-500 mb-2">
            Found {adversarial.contradicting_chunks.length} potentially
            contradicting chunk(s):
          </div>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {adversarial.contradicting_chunks.slice(0, 2).map((c, i) => (
              <div
                key={i}
                className="text-xs p-2 bg-red-900/20 border border-red-900/30 rounded"
              >
                <div className="text-red-300 mb-1">
                  Contradiction: {(c.contradiction_score * 100).toFixed(0)}%
                </div>
                <div className="text-gray-400">
                  {c.text?.substring(0, 200)}...
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}