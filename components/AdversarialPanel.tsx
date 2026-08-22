"use client";
import { Adversarial } from "@/lib/api";
import { Shield, ShieldAlert, ShieldCheck, AlertTriangle } from "lucide-react";

interface Props {
  adversarial?: Adversarial;
}

export default function AdversarialPanel({ adversarial }: Props) {
  if (!adversarial) return null;

  const colorMap: Record<string, { badge: string; box: string; icon: any }> = {
    green: {
      badge: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
      box: "bg-emerald-950/20 border-emerald-500/30 text-emerald-200",
      icon: ShieldCheck,
    },
    yellow: {
      badge: "text-amber-400 border-amber-500/30 bg-amber-500/10",
      box: "bg-amber-950/20 border-amber-500/30 text-amber-200",
      icon: AlertTriangle,
    },
    red: {
      badge: "text-rose-400 border-rose-500/30 bg-rose-500/10",
      box: "bg-rose-950/20 border-rose-500/30 text-rose-200",
      icon: ShieldAlert,
    },
  };

  const scheme = colorMap[adversarial.verdict_color] || colorMap.green;
  const Icon = scheme.icon;

  return (
    <div className="glass-card-interactive p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center">
            <Icon className={`w-4 h-4 ${scheme.badge.split(" ")[0]}`} />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
              Adversarial Guardrail Test
            </h3>
            <span className="text-xs text-slate-400">Contradiction & Vulnerability Inspection</span>
          </div>
        </div>

        <span className={`px-2.5 py-1 text-xs font-bold rounded-full border ${scheme.badge}`}>
          Verdict: {adversarial.verdict}
        </span>
      </div>

      {/* Main Verdict Box */}
      <div className={`p-4 rounded-xl border ${scheme.box} space-y-1`}>
        <div className="font-bold text-base flex items-center gap-2">
          <Icon className="w-5 h-5 flex-shrink-0" />
          <span>{adversarial.verdict_message}</span>
        </div>
      </div>

      {/* Robustness Score Bar */}
      <div className="p-3.5 rounded-xl bg-slate-950/40 border border-slate-800 space-y-2">
        <div className="flex justify-between text-xs text-slate-300 font-medium">
          <span>Adversarial Robustness Score</span>
          <span className="font-mono font-bold text-indigo-400">
            {Math.round(adversarial.robustness_score * 100)}%
          </span>
        </div>
        <div className="h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
          <div
            className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400 rounded-full"
            style={{ width: `${adversarial.robustness_score * 100}%` }}
          />
        </div>
      </div>

      {/* Contradicting Chunks Breakdown */}
      {adversarial.contradicting_chunks && adversarial.contradicting_chunks.length > 0 && (
        <div>
          <div className="text-xs text-slate-400 mb-2 font-medium">
            Flagged {adversarial.contradicting_chunks.length} Potential Contradiction(s):
          </div>
          <div className="space-y-2 max-h-44 overflow-y-auto">
            {adversarial.contradicting_chunks.slice(0, 2).map((c, i) => (
              <div
                key={i}
                className="text-xs p-3 bg-rose-950/30 border border-rose-500/30 rounded-xl space-y-1"
              >
                <div className="text-rose-300 font-semibold flex items-center justify-between">
                  <span>Contradiction Severity</span>
                  <span className="font-mono">{Math.round(c.contradiction_score * 100)}%</span>
                </div>
                <div className="text-slate-300 leading-relaxed italic">
                  "{c.text?.substring(0, 200)}..."
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}