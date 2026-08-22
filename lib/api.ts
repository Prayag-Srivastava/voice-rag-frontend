import axios from "axios";

const API_URL = "http://localhost:8000";

const client = axios.create({
  baseURL: API_URL,
  timeout: 120000,
});

export interface QueryResponse {
  success: boolean;
  query?: string;
  transcript?: string;
  answer?: string;
  confidence?: string;
  grounding_score?: number;
  hallucination_warning?: boolean;
  mode?: string;
  sources?: Source[];
  unique_features?: UniqueFeatures;
  acoustic_analysis?: AcousticAnalysis;
  acoustic_modifiers?: any;
  reformulation?: Reformulation;
  latency?: Record<string, number>;
  message?: string;
  emoji?: string;
  blocked_by?: string;
}

export interface Source {
  text: string;
  full_text: string;
  strategy: string;
  score: number;
  retrieval_type: string;
  tournament_rank?: number;
  tournament_wins?: number;
}

export interface UniqueFeatures {
  drift_detection?: DriftDetection;
  tournament?: any;
  chunk_autopsy?: ChunkAutopsy;
  adversarial?: Adversarial;
}

export interface DriftDetection {
  stability_score: number;
  drift_score: number;
  stability_label: string;
  stability_color: string;
  message: string;
  per_paraphrase_overlap: Array<{ paraphrase: string; overlap: number }>;
}

export interface ChunkAutopsy {
  query: string;
  autopsies: Array<{
    chunk_text: string;
    chunk_score: number;
    chunk_strategy: string;
    top_contributing_words: Array<{
      word: string;
      contribution: number;
      is_positive: boolean;
    }>;
    highlighted_tokens: Array<{
      word: string;
      highlighted: boolean;
      contribution: number;
    }>;
  }>;
}

export interface Adversarial {
  verdict: string;
  verdict_color: string;
  verdict_message: string;
  robustness_score: number;
  contradicting_chunks: any[];
  worst_case: any;
}

export interface AcousticAnalysis {
  success: boolean;
  acoustic_features?: {
    pace: string;
    energy: string;
    hesitation_level: string;
    tone: string;
    mean_pitch_hz: number;
    is_question_tone: boolean;
    silence_ratio: number;
  };
  speaking_style?: string;
  retrieval_modifiers?: {
    reasoning: string[];
  };
}

export interface Reformulation {
  original: string;
  paraphrases: string[];
}

export const api = {
  async textQuery(
    query: string,
    runUniqueFeatures: boolean = true
  ): Promise<QueryResponse> {
    const res = await client.post("/query/text", {
      query,
      run_unique_features: runUniqueFeatures,
    });
    return res.data;
  },

  async fastQuery(query: string): Promise<QueryResponse> {
    const res = await client.post("/query/fast", { query });
    return res.data;
  },

  async balancedQuery(query: string): Promise<QueryResponse> {
    const res = await client.post("/query/balanced", { query });
    return res.data;
  },

  async voiceQuery(
    audioBlob: Blob,
    language: string = "en-IN"
  ): Promise<QueryResponse> {
    const formData = new FormData();
    formData.append("audio", audioBlob, "audio.wav");
    formData.append("language", language);
    formData.append("run_unique_features", "true");

    const res = await client.post("/query/voice", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
  },

  async getLatencyStats() {
    const res = await client.get("/analytics/latency");
    return res.data;
  },

  async getCartography() {
    const res = await client.get("/analytics/cartography");
    return res.data;
  },

  async health() {
    const res = await client.get("/health");
    return res.data;
  },
};