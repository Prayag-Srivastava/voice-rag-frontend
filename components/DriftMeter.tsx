"use client";
import { DriftDetection } from "@/lib/api";
import { Activity, TrendingUp } from "lucide-react";

interface Props {
  drift?: DriftDetection;
}

export default function DriftMeter({ drift }: Props) {
  if (!drift) return null;

  const stabilityPct = (drift.stability_score * 100).toFixed(0);

  const colorMap: Record<string, string> = {
    green: "from-green-500 to-emerald-500",
    yellow: "from-yellow-500 to-orange-500",
    red: "from-red-500 to-pink-500",
  };

  const textColorMap: Record<string, string> = {
    green: "text-green-400",
    yellow: "text-yellow-400",
    red: "text-red-400",
  };

  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Activity className={`w-5 h-5 ${textColorMap[drift.stability_color]}`} />
        <h3 className="font-semibold gradient-text">Retrieval Stability</h3>
        <span
          className={`ml-auto px-2 py-1 text-xs rounded-full font-bold border ${textColorMap[drift.stability_color]}`}
        >
          {drift.stability_label}
        </span>
      </div>

      <div className="mb-3">
        <div className="flex justify-between text-xs text-gray-400 mb-2">
          <span>Stability Score</span>
          <span className="font-mono">{stabilityPct}%</span>
        </div>
        <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r ${colorMap[drift.stability_color]} transition-all`}
            style={{ width: `${stabilityPct}%` }}
          />
        </div>
      </div>

      <div className="text-sm text-gray-300 mb-4">{drift.message}</div>

      <div className="pt-3 border-t border-gray-800">
        <div className="text-xs text-gray-500 mb-2 flex items-center gap-1">
          <TrendingUp className="w-3 h-3" />
          Tested against {drift.per_paraphrase_overlap.length} paraphrases
        </div>
        <div className="space-y-2">
          {drift.per_paraphrase_overlap.map((item, i) => (
            <div key={i} className="text-xs">
              <div className="text-gray-400 mb-1 italic">
                "{item.paraphrase}"
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500"
                    style={{ width: `${item.overlap * 100}%` }}
                  />
                </div>
                <span className="text-gray-500 font-mono w-10 text-right">
                  {(item.overlap * 100).toFixed(0)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}