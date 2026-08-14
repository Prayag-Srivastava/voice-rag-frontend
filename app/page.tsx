"use client";
import { useState } from "react";
import { api, QueryResponse } from "@/lib/api";
import VoiceInput from "@/components/VoiceInput";
import AnswerPanel from "@/components/AnswerPanel";
import DriftMeter from "@/components/DriftMeter";
import ChunkAutopsyPanel from "@/components/ChunkAutopsyPanel";
import AdversarialPanel from "@/components/AdversarialPanel";
import LatencyDashboard from "@/components/LatencyDashboard";
import SourcesPanel from "@/components/SourcesPanel";
import AcousticPanel from "@/components/AcousticPanel";
import { Send, Loader2 } from "lucide-react";

export default function Home() {
  const [mode, setMode] = useState<"voice" | "text">("text");
  const [textInput, setTextInput] = useState("");
  const [language, setLanguage] = useState("en-IN");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<QueryResponse | null>(null);
  const [fastMode, setFastMode] = useState(false);

  const handleTextSubmit = async () => {
    if (!textInput.trim()) return;
    setLoading(true);
    try {
      const res = await api.textQuery(textInput, !fastMode);
      setResponse(res);
    } catch (e: any) {
      alert("Error: " + e.message);
    }
    setLoading(false);
  };

  const handleVoiceInput = async (audioBlob: Blob) => {
    setLoading(true);
    try {
      const res = await api.voiceQuery(audioBlob, language);
      setResponse(res);
    } catch (e: any) {
      alert("Error: " + (e.response?.data?.detail || e.message));
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-2">
            Voice RAG Intelligence
          </h1>
          <p className="text-gray-400">
            MSMARCO-XI · 5 Chunking Strategies · Hybrid Retrieval · Acoustic-Aware
          </p>
        </header>

        <div className="glass-card p-6 mb-6">
          <div className="flex gap-2 mb-4 flex-wrap">
            <button
              onClick={() => setMode("text")}
              className={`px-4 py-2 rounded ${
                mode === "text"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-800 text-gray-400"
              }`}
            >
              Text Input
            </button>
            <button
              onClick={() => setMode("voice")}
              className={`px-4 py-2 rounded ${
                mode === "voice"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-800 text-gray-400"
              }`}
            >
              Voice Input
            </button>

            {mode === "voice" && (
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="ml-auto px-3 py-2 bg-gray-800 text-white rounded"
              >
                <option value="en-IN">English</option>
                <option value="hi-IN">Hindi</option>
                <option value="ta-IN">Tamil</option>
                <option value="te-IN">Telugu</option>
                <option value="kn-IN">Kannada</option>
                <option value="ml-IN">Malayalam</option>
              </select>
            )}
          </div>

          {mode === "text" ? (
            <>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleTextSubmit()}
                  placeholder="Ask anything from the knowledge base..."
                  className="flex-1 px-4 py-3 bg-black/40 border border-gray-800 rounded text-white focus:border-blue-500 focus:outline-none"
                  disabled={loading}
                />
                <button
                  onClick={handleTextSubmit}
                  disabled={loading || !textInput.trim()}
                  className="px-6 py-3 bg-blue-500 hover:bg-blue-600 disabled:opacity-50 rounded flex items-center gap-2"
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                  Ask
                </button>
              </div>

              <div className="flex items-center gap-2 mt-3 text-sm">
                <input
                  type="checkbox"
                  id="fastMode"
                  checked={fastMode}
                  onChange={(e) => setFastMode(e.target.checked)}
                  className="cursor-pointer"
                />
                <label htmlFor="fastMode" className="text-gray-400 cursor-pointer">
                  Fast mode (skip drift/tournament/autopsy for &lt;200ms latency)
                </label>
              </div>
            </>
          ) : (
            <div className="py-6">
              <VoiceInput onAudioReady={handleVoiceInput} disabled={loading} />
            </div>
          )}
        </div>

        {response && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-6">
              <AnswerPanel response={response} />
              <SourcesPanel sources={response.sources} />
              {response.acoustic_analysis && (
                <AcousticPanel acoustic={response.acoustic_analysis} />
              )}
            </div>

            <div className="space-y-6">
              <LatencyDashboard />
              {response.unique_features?.drift_detection && (
                <DriftMeter drift={response.unique_features.drift_detection} />
              )}
              {response.unique_features?.adversarial && (
                <AdversarialPanel
                  adversarial={response.unique_features.adversarial}
                />
              )}
              {response.unique_features?.chunk_autopsy && (
                <ChunkAutopsyPanel
                  autopsy={response.unique_features.chunk_autopsy}
                />
              )}
            </div>
          </div>
        )}

        {!response && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card p-8 text-center text-gray-400">
              Ask a question to see the magic ✨
            </div>
            <LatencyDashboard />
          </div>
        )}
      </div>
    </main>
  );
}