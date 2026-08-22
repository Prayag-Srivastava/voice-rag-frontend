"use client";
import { DriftDetection } from "@/lib/api";
import { Activity, TrendingUp, ShieldCheck, RefreshCw } from "lucide-react";

interface Props {
  drift?: DriftDetection;
}

export default function DriftMeter({ drift }: Props) {
  if (!drift) return null;

  const stabilityPct = Math.round(drift.stability_score * 100);

  const colorMap: Record<string, { bar: string; text: string; bg: string; border: string }> = {
    green: {
      bar: "from-emerald-500 to-cyan-400",
      text: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/30",
    },
    yellow: {
      bar: "from-amber-500 to-orange-400",
      text: "text-amber-400",
      bg: "bg-amber-500/10",
      border: "border-amber-500/30",
    },
    red: {
      bar: "from-rose-500 to-pink-500",
      text: "text-rose-400",
      bg: "bg-rose-500/10",
      border: "border-rose-500/30",
    },
  };

  const scheme = colorMap[drift.stability_color] || colorMap.green;

  return (
    <div className="glass-card-interactive p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
            <Activity className={`w-4 h-4 ${scheme.text}`} />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
              Retrieval Stability (Drift Meter)
            </h3>
            <span className="text-xs text-slate-400">Robustness across semantic paraphrases</span>
          </div>
        </div>

        <span className={`px-2.5 py-1 text-xs font-bold rounded-full border ${scheme.bg} ${scheme.border} ${scheme.text}`}>
          {drift.stability_label}
        </span>
      </div>

      {/* Stability Score Meter */}
      <div className="p-4 rounded-xl bg-slate-950/40 border border-slate-800/80 space-y-2">
        <div className="flex justify-between text-xs text-slate-300 font-medium">
          <span>Semantic Paraphrase Stability</span>
          <span className={`font-mono font-bold ${scheme.text}`}>{stabilityPct}%</span>
        </div>
        <div className="h-3 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${scheme.bar} transition-all duration-500`}
            style={{ width: `${stabilityPct}%` }}
          />
        </div>
        <p className="text-xs text-slate-400 mt-1">{drift.message}</p>
      </div>

      {/* Paraphrases Overlap List */}
      <div className="pt-2">
        <div className="text-xs text-slate-400 mb-2 font-medium flex items-center gap-1.5">
          <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
          <span>Tested against {drift.per_paraphrase_overlap.length} query variations:</span>
        </div>
        <div className="space-y-2.5">
          {drift.per_paraphrase_overlap.map((item, i) => (
            <div key={i} className="p-2.5 rounded-lg bg-slate-950/30 border border-slate-800/60 text-xs">
              <div className="text-slate-300 mb-1.5 italic font-medium">
                "{item.paraphrase}"
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full"
                    style={{ width: `${item.overlap * 100}%` }}
                  />
                </div>
                <span className="text-slate-200 font-mono font-bold w-12 text-right">
                  {Math.round(item.overlap * 100)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}