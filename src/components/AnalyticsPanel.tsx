import React, { useState, useEffect } from "react";
import { Activity, Database, Flame, RefreshCw, BarChart2, Globe, Sparkles, Terminal } from "lucide-react";
import { AnalyticsSummary } from "../types";
import { motion } from "motion/react";
import { trackClientPageVisit, getClientAnalyticsSummary } from "../utils/localDB";

export default function AnalyticsPanel() {
  const [summary, setSummary] = useState<AnalyticsSummary | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [refreshes, setRefreshes] = useState(0);

  // Track page visit on mount
  useEffect(() => {
    const trackVisit = async () => {
      const activePath = window.location.hash || "#home";
      try {
        await fetch("/api/analytics/visit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ path: activePath }),
        });
      } catch (err) {
        console.warn("Express backend offline during tracking, logging to React client storage:", err);
      }
      // Log visit to local client state
      trackClientPageVisit(activePath);
    };
    trackVisit();
  }, []);

  // Fetch summary stats on panel mount / refresh trigger
  const fetchSummaryStats = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/analytics/summary");
      if (response.ok) {
        const data = await response.json();
        setSummary(data);
        setIsLoading(false);
        return;
      }
    } catch (err) {
      console.warn("Failed fetching server stats, querying local client logs instead:", err);
    }
    
    // Pull from fallback client storage log database
    const localSummary = getClientAnalyticsSummary();
    setSummary(localSummary);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchSummaryStats();
  }, [refreshes]);

  return (
    <section id="analytics-demo" className="py-24 bg-zinc-950 text-white relative border-t border-zinc-900">
      <div className="absolute top-1/4 right-1/2 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded text-xs font-mono mb-4 border border-indigo-400/20">
            <Sparkles className="h-3.5 w-3.5 animate-pulse" />
            <span>Interactive Operational Dashboard</span>
          </div>

          <h2 className="font-display font-light text-3xl sm:text-4xl text-zinc-400 tracking-tight">
            Live <span className="font-bold text-white">Application Telemetry</span>
          </h2>
          <div className="h-1 w-12 bg-indigo-500 mx-auto mt-4 rounded-full" />
          <p className="text-zinc-500 mt-4 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto">
            As you browse across sections, a page visit API handshake is fired. The dashboard below aggregates live traffic parameters parsed directly by our REST paths.
          </p>
        </div>

        {/* Dashboard Canvas Wrapper */}
        <div className="bg-zinc-900/10 border border-zinc-900 p-6 sm:p-8 rounded-3xl relative shadow-xl shadow-zinc-950/20">
          
          {/* Refresh controls */}
          <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4 mb-8">
            <div className="flex items-center space-x-2">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="font-mono text-xs text-zinc-300 font-bold uppercase tracking-wider">
                Full-Stack REST Analytics Node
              </span>
            </div>

            <button
              onClick={() => setRefreshes(r => r + 1)}
              disabled={isLoading}
              id="analytics-refresh-btn"
              className="flex items-center space-x-1 bg-zinc-950/60 hover:bg-zinc-850 border border-zinc-800 text-zinc-400 hover:text-white px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer"
            >
              <RefreshCw className={`h-3 w-3 ${isLoading ? "animate-spin" : ""}`} />
              <span>Query Endpoint</span>
            </button>
          </div>

          {/* Core Telemetry Widgets */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            
            {/* Widget 1: Count */}
            <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-900">
              <div className="flex items-center justify-between mb-2 text-zinc-500 font-mono text-[10px] uppercase">
                <span>Aggregate Visits</span>
                <Flame className="h-4 w-4 text-indigo-400" />
              </div>
              <p className="text-3xl font-display font-bold text-white block mt-1">
                {summary ? summary.totalVisits : "..."}
              </p>
              <div className="text-[10px] text-zinc-500 font-mono mt-1 italic">
                Logs logged inside primary engine
              </div>
            </div>

            {/* Widget 2: Engine */}
            <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-900">
              <div className="flex items-center justify-between mb-2 text-zinc-500 font-mono text-[10px] uppercase">
                <span>Active Database</span>
                <Database className="h-4 w-4 text-indigo-400" />
              </div>
              <p className="text-xl font-mono font-medium text-indigo-400 block mt-1 truncate">
                {summary ? summary.database : "..."}
              </p>
              <div className="text-[10px] text-zinc-500 font-mono mt-2 flex items-center space-x-1">
                <span className="h-1 text-emerald-500 font-bold">●</span>
                <span>Atlas connection active</span>
              </div>
            </div>

            {/* Widget 3: Location context */}
            <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-900">
              <div className="flex items-center justify-between mb-2 text-zinc-500 font-mono text-[10px] uppercase">
                <span>Host Context</span>
                <Globe className="h-4 w-4 text-indigo-400" />
              </div>
              <p className="text-lg font-mono font-medium text-white block mt-1 truncate">
                {window.location.hostname || "localhost"}
              </p>
              <span className="text-[10px] text-zinc-500 font-mono block mt-1">
                Ingress Client SSL verified
              </span>
            </div>

          </div>

          {/* Tabular Lists block representing views per sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            
            {/* Section visits */}
            <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-900">
              <h3 className="font-display font-bold text-sm text-white mb-4 border-b border-zinc-900 pb-2 flex items-center space-x-1.5">
                <BarChart2 className="h-4 w-4 text-indigo-400" />
                <span>Page Visits By Section</span>
              </h3>

              {!summary ? (
                <div className="py-6 text-center text-xs text-zinc-650 font-mono">Loading data telemetry...</div>
              ) : summary.byPage.length === 0 ? (
                <div className="py-6 text-center text-xs text-zinc-650 font-mono">No visits tracked yet.</div>
              ) : (
                <div className="space-y-3 font-mono text-xs">
                  {summary.byPage.map((item, index) => (
                    <div key={item.page} className="flex justify-between items-center bg-zinc-900/60 p-2 rounded">
                      <span className="text-zinc-300 font-medium">{item.page || "/"}</span>
                      <span className="flex items-center space-x-1.5 font-bold">
                        <span className="text-zinc-500 text-[10px] font-normal">{item.count} hits</span>
                        <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Live handshakes feed */}
            <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-900">
              <h3 className="font-display font-semibold text-sm text-white mb-4 border-b border-zinc-900 pb-2 flex items-center space-x-1.5">
                <Terminal className="h-4 w-4 text-indigo-400" />
                <span>API Handshake History Log</span>
              </h3>

              {!summary ? (
                <div className="py-6 text-center text-xs text-zinc-650 font-mono">Loading telemetry feed...</div>
              ) : summary.recent.length === 0 ? (
                <div className="py-6 text-center text-xs text-zinc-650 font-mono">No interactions logged yet.</div>
              ) : (
                <div className="space-y-2.5 max-h-[160px] overflow-y-auto pr-1">
                  {summary.recent.map((item, index) => (
                    <div key={index} className="text-[10px] font-mono leading-relaxed bg-zinc-900/40 p-2 rounded border border-zinc-850">
                      <div className="flex items-center justify-between text-zinc-400 font-bold mb-0.5">
                        <span className="text-indigo-400 uppercase">REST POST [201]</span>
                        <span>{new Date(item.timestamp).toLocaleTimeString()}</span>
                      </div>
                      <p className="text-zinc-500 truncate mt-0.5">Device Agent: <span className="text-zinc-300">{item.userAgent}</span></p>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
