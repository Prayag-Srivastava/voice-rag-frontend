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
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Zap className="w-5 h-5 text-yellow-400" />
        <h3 className="font-semibold gradient-text">Latency Dashboard</h3>
        <button
          onClick={fetchStats}
          className="ml-auto p-1 hover:bg-gray-700 rounded"
        >
          <RefreshCw
            className={`w-4 h-4 text-gray-400 ${loading ? "animate-spin" : ""}`}
          />
        </button>
      </div>

      {stats && (
        <>
          <div className="grid grid-cols-4 gap-3 mb-4">
            {[
              { label: "P50", value: stats.overall.p50, color: "green" },
              { label: "P70", value: stats.overall.p70, color: "blue" },
              { label: "P90", value: stats.overall.p90, color: "yellow" },
              { label: "P100", value: stats.overall.p100, color: "red" },
            ].map((m) => (
              <div key={m.label} className="text-center p-2 bg-black/30 rounded">
                <div className="text-xs text-gray-500 mb-1">{m.label}</div>
                <div className={`text-lg font-mono text-${m.color}-400`}>
                  {m.value.toFixed(0)}
                </div>
                <div className="text-xs text-gray-500">ms</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-800">
            <div>
              <div className="text-xs text-gray-500">Total Requests</div>
              <div className="text-lg font-mono text-white">
                {stats.total_requests}
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-500">Success Rate</div>
              <div className="text-lg font-mono text-green-400">
                {stats.success_rate}%
              </div>
            </div>
          </div>

          <div className="mt-3 p-2 bg-blue-500/10 border border-blue-500/30 rounded text-xs text-blue-300">
            Target: &lt; 200ms | Mean:{" "}
            <span className="font-mono">{stats.overall.mean.toFixed(0)}ms</span>
          </div>
        </>
      )}
    </div>
  );
}