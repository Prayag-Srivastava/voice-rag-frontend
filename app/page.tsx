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
import { Send, Loader2, Zap, Sparkles, Type, Mic } from "lucide-react";

type Mode = "fast" | "balanced" | "full";

export default function Home() {
  const [inputMode, setInputMode] = useState<"voice" | "text">("text");
  const [queryMode, setQueryMode] = useState<Mode>("full");
  const [textInput, setTextInput] = useState("");
  const [language, setLanguage] = useState("en-IN");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<QueryResponse | null>(null);

  const handleTextSubmit = async () => {
    if (!textInput.trim()) return;
    setLoading(true);
    try {
      let res;
      if (queryMode === "fast") {
        res = await api.fastQuery(textInput);
      } else if (queryMode === "balanced") {
        res = await api.balancedQuery(textInput);
      } else {
        res = await api.textQuery(textInput, true);
      }
      setResponse(res);
    } catch (e: any) {
      alert("Error: " + (e.response?.data?.detail || e.message));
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
        {/* Header */}
        <header className="mb-10 text-center animate-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full border border-indigo-500/30 bg-indigo-500/10">
            <Sparkles className="w-3 h-3 text-indigo-400" />
            <span className="text-xs text-indigo-300 font-medium">
              HH Goa 2026 · Bilingual RAG
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-3 tracking-tight">
            Voice RAG Intelligence
          </h1>
          <p className="text-gray-500 text-sm md:text-base">
            5 chunking strategies · Hybrid retrieval · Acoustic-aware · Self-explainable
          </p>
        </header>

        {/* Input Card */}
        <div className="glass-card p-6 mb-6 animate-in">
          {/* Input Mode Tabs */}
          <div className="flex gap-2 mb-5 flex-wrap items-center">
            <button
              onClick={() => setInputMode("text")}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-all ${inputMode === "text"
                  ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/30"
                  : "bg-zinc-800/50 text-zinc-400 hover:bg-zinc-800"
                }`}
            >
              <Type className="w-4 h-4" />
              Text
            </button>
            <button
              onClick={() => setInputMode("voice")}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-all ${inputMode === "voice"
                  ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/30"
                  : "bg-zinc-800/50 text-zinc-400 hover:bg-zinc-800"
                }`}
            >
              <Mic className="w-4 h-4" />
              Voice
            </button>

            {inputMode === "voice" && (
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="ml-auto px-3 py-2 bg-zinc-800/50 text-white rounded-lg text-sm border border-zinc-700"
              >
                <option value="en-IN">English</option>
                <option value="hi-IN">Hindi</option>
                <option value="ta-IN">Tamil</option>
                <option value="te-IN">Telugu</option>
                <option value="kn-IN">Kannada</option>
                <option value="ml-IN">Malayalam</option>
                <option value="bn-IN">Bengali</option>
                <option value="gu-IN">Gujarati</option>
                <option value="mr-IN">Marathi</option>
                <option value="pa-IN">Punjabi</option>
              </select>
            )}
          </div>

          {/* Text Input */}
          {inputMode === "text" ? (
            <>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleTextSubmit()}
                  placeholder="Ask anything from the knowledge base..."
                  className="flex-1 px-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-lg text-white placeholder-zinc-600 text-sm"
                  disabled={loading}
                />
                <button
                  onClick={handleTextSubmit}
                  disabled={loading || !textInput.trim()}
                  className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg flex items-center gap-2 font-medium text-sm text-white transition-colors"
                >
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  Ask
                </button>
              </div>

              {/* Query Mode Selector */}
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => setQueryMode("fast")}
                  className={`flex-1 p-3 rounded-lg border text-left transition-all ${queryMode === "fast"
                      ? "border-green-500/50 bg-green-500/10"
                      : "border-zinc-800 bg-zinc-900/30 hover:border-zinc-700"
                    }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Zap
                      className={`w-4 h-4 ${queryMode === "fast" ? "text-green-400" : "text-zinc-500"
                        }`}
                    />
                    <span
                      className={`text-xs font-semibold ${queryMode === "fast" ? "text-green-300" : "text-zinc-400"
                        }`}
                    >
                      FAST
                    </span>
                    <span className="text-xs text-zinc-600 ml-auto">&lt;200ms</span>
                  </div>
                  <div className="text-xs text-zinc-500">Vector search only</div>
                </button>

                <button
                  onClick={() => setQueryMode("balanced")}
                  className={`flex-1 p-3 rounded-lg border text-left transition-all ${queryMode === "balanced"
                      ? "border-yellow-500/50 bg-yellow-500/10"
                      : "border-zinc-800 bg-zinc-900/30 hover:border-zinc-700"
                    }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <div
                      className={`w-4 h-4 rounded-full ${queryMode === "balanced"
                          ? "bg-yellow-400"
                          : "bg-zinc-700"
                        }`}
                    />
                    <span
                      className={`text-xs font-semibold ${queryMode === "balanced"
                          ? "text-yellow-300"
                          : "text-zinc-400"
                        }`}
                    >
                      BALANCED
                    </span>
                    <span className="text-xs text-zinc-600 ml-auto">~1-2s</span>
                  </div>
                  <div className="text-xs text-zinc-500">Vector + LLM answer</div>
                </button>

                <button
                  onClick={() => setQueryMode("full")}
                  className={`flex-1 p-3 rounded-lg border text-left transition-all ${queryMode === "full"
                      ? "border-purple-500/50 bg-purple-500/10"
                      : "border-zinc-800 bg-zinc-900/30 hover:border-zinc-700"
                    }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Sparkles
                      className={`w-4 h-4 ${queryMode === "full"
                          ? "text-purple-400"
                          : "text-zinc-500"
                        }`}
                    />
                    <span
                      className={`text-xs font-semibold ${queryMode === "full"
                          ? "text-purple-300"
                          : "text-zinc-400"
                        }`}
                    >
                      FULL
                    </span>
                    <span className="text-xs text-zinc-600 ml-auto">~15s</span>
                  </div>
                  <div className="text-xs text-zinc-500">All unique features</div>
                </button>
              </div>
            </>
          ) : (
            <div className="py-6">
              <VoiceInput onAudioReady={handleVoiceInput} disabled={loading} />
            </div>
          )}
        </div>

        {/* Results */}
        {response && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in">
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
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in">
            <div className="glass-card p-12 text-center">
              <Sparkles className="w-8 h-8 text-indigo-400 mx-auto mb-3" />
              <div className="text-zinc-400 text-sm">
                Ask a question to see the magic
              </div>
              <div className="text-zinc-600 text-xs mt-2">
                Try: "What is the Manhattan Project?"
              </div>
            </div>
            <LatencyDashboard />
          </div>
        )}

        <footer className="mt-12 text-center text-xs text-zinc-600">
          <div className="mb-1">
            Powered by ChromaDB · Sarvam AI · Groq · sentence-transformers
          </div>
          <div>#RAGInGoa</div>
        </footer>
      </div>
    </main>
  );
}