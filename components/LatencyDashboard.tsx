"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Zap, RefreshCw } from "lucide-react";

interface Stats {
  overall: {
    p50: number;
    p70: number;
    p90: number;
    p100: number;
    mean: number;
    count: number;
  };
  success_rate: number;
  total_requests: number;
}

export default function LatencyDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const data = await api.getLatencyStats();
      setStats(data);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-2 mb-5">
        <Zap className="w-4 h-4 text-yellow-400" />
        <h3 className="font-semibold text-sm gradient-text">Latency Analytics</h3>
        <button
          onClick={fetchStats}
          className="ml-auto p-1.5 hover:bg-zinc-800 rounded-md transition-colors"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 text-zinc-400 ${loading ? "animate-spin" : ""}`}
          />
        </button>
      </div>

      {stats ? (
        <>
          <div className="grid grid-cols-4 gap-2 mb-5">
            {[
              { label: "P50", value: stats.overall.p50, color: "text-green-400" },
              { label: "P70", value: stats.overall.p70, color: "text-blue-400" },
              { label: "P90", value: stats.overall.p90, color: "text-yellow-400" },
              { label: "P100", value: stats.overall.p100, color: "text-red-400" },
            ].map((m) => (
              <div
                key={m.label}
                className="p-3 bg-zinc-900/50 rounded-lg border border-zinc-800"
              >
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">
                  {m.label}
                </div>
                <div className={`text-lg font-mono font-semibold ${m.color} metric-value`}>
                  {m.value.toFixed(0)}
                </div>
                <div className="text-[10px] text-zinc-600">ms</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-zinc-800">
            <div>
              <div className="text-xs text-zinc-500 mb-1">Requests</div>
              <div className="text-base font-mono text-white metric-value">
                {stats.total_requests}
              </div>
            </div>
            <div>
              <div className="text-xs text-zinc-500 mb-1">Success</div>
              <div className="text-base font-mono text-green-400 metric-value">
                {stats.success_rate}%
              </div>
            </div>
          </div>

          <div className="mt-4 p-3 bg-indigo-500/5 border border-indigo-500/20 rounded-lg">
            <div className="flex justify-between text-xs">
              <span className="text-indigo-300">Target: &lt; 200ms</span>
              <span className="text-zinc-400">
                Mean:{" "}
                <span className="font-mono text-white">
                  {stats.overall.mean.toFixed(0)}ms
                </span>
              </span>
            </div>
          </div>
        </>
      ) : (
        <div className="text-zinc-500 text-sm text-center py-4">Loading...</div>
      )}
    </div>
  );
}