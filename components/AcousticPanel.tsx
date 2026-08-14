"use client";
import { AcousticAnalysis } from "@/lib/api";
import { Waves } from "lucide-react";

interface Props {
  acoustic?: AcousticAnalysis;
}

export default function AcousticPanel({ acoustic }: Props) {
  if (!acoustic || !acoustic.success || !acoustic.acoustic_features) return null;

  const f = acoustic.acoustic_features;

  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Waves className="w-5 h-5 text-cyan-400" />
        <h3 className="font-semibold gradient-text">Acoustic Intelligence</h3>
      </div>

      <div className="mb-4 p-3 bg-cyan-500/10 border border-cyan-500/30 rounded">
        <div className="text-xs text-cyan-300 mb-1">Speaking Style</div>
        <div className="text-lg font-semibold text-cyan-100 capitalize">
          {acoustic.speaking_style?.replace(/_/g, " ")}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
        <div className="p-2 bg-black/30 rounded">
          <div className="text-xs text-gray-500">Pace</div>
          <div className="text-white capitalize">{f.pace}</div>
        </div>
        <div className="p-2 bg-black/30 rounded">
          <div className="text-xs text-gray-500">Energy</div>
          <div className="text-white capitalize">{f.energy}</div>
        </div>
        <div className="p-2 bg-black/30 rounded">
          <div className="text-xs text-gray-500">Hesitation</div>
          <div className="text-white capitalize">{f.hesitation_level}</div>
        </div>
        <div className="p-2 bg-black/30 rounded">
          <div className="text-xs text-gray-500">Tone</div>
          <div className="text-white capitalize">{f.tone}</div>
        </div>
      </div>

      {acoustic.retrieval_modifiers?.reasoning &&
        acoustic.retrieval_modifiers.reasoning.length > 0 && (
          <div>
            <div className="text-xs text-gray-500 mb-2">
              Retrieval adaptations:
            </div>
            <div className="space-y-1">
              {acoustic.retrieval_modifiers.reasoning.map((r, i) => (
                <div
                  key={i}
                  className="text-xs p-2 bg-blue-500/10 border border-blue-500/30 rounded text-blue-300"
                >
                  → {r}
                </div>
              ))}
            </div>
          </div>
        )}
    </div>
  );
}