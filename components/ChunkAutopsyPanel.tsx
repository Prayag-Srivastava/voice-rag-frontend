"use client";
import { ChunkAutopsy } from "@/lib/api";
import { Microscope } from "lucide-react";
import { useState } from "react";

interface Props {
  autopsy?: ChunkAutopsy;
}

export default function ChunkAutopsyPanel({ autopsy }: Props) {
  const [selected, setSelected] = useState(0);
  if (!autopsy || !autopsy.autopsies?.length) return null;

  const current = autopsy.autopsies[selected];

  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Microscope className="w-5 h-5 text-purple-400" />
        <h3 className="font-semibold gradient-text">Chunk Autopsy</h3>
        <div className="ml-auto text-xs text-gray-500">
          Why was this chunk retrieved?
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        {autopsy.autopsies.map((_, i) => (
          <button
            key={i}
            onClick={() => setSelected(i)}
            className={`px-3 py-1 text-xs rounded ${
              selected === i
                ? "bg-purple-500 text-white"
                : "bg-gray-800 text-gray-400 hover:bg-gray-700"
            }`}
          >
            Chunk {i + 1}
          </button>
        ))}
      </div>

      <div className="p-4 bg-black/30 rounded-lg mb-4 max-h-64 overflow-y-auto text-sm leading-relaxed">
        {current.highlighted_tokens.map((token, i) => (
          <span
            key={i}
            className={
              token.highlighted
                ? "bg-yellow-400/30 text-yellow-100 px-1 rounded font-semibold"
                : "text-gray-400"
            }
            title={
              token.highlighted
                ? `Contribution: +${token.contribution.toFixed(4)}`
                : ""
            }
          >
            {token.word}{" "}
          </span>
        ))}
      </div>

      <div>
        <div className="text-xs text-gray-500 mb-2">
          Top contributing words:
        </div>
        <div className="flex flex-wrap gap-2">
          {current.top_contributing_words.slice(0, 6).map((w, i) => (
            <div
              key={i}
              className={`px-2 py-1 text-xs rounded font-mono ${
                w.is_positive
                  ? "bg-green-500/20 text-green-300 border border-green-500/30"
                  : "bg-red-500/20 text-red-300 border border-red-500/30"
              }`}
            >
              {w.word}: {w.contribution > 0 ? "+" : ""}
              {w.contribution.toFixed(3)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}