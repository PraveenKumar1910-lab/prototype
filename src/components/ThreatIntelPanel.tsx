"use client";

import { Globe, Users, Database, Atom } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface ThreatIndicator {
  id: string;
  timestamp: string;
  indicator: string;
  indicatorType: string;
  threatActor: string | null;
  description: string;
  severity: string;
  source: string;
  confidence: number;
  tags: string[] | null;
  isQuantumRelated: boolean;
  lastSeen: string | null;
}

interface ThreatIntelData {
  indicators: ThreatIndicator[];
  sourceDistribution: Array<{ source: string; count: number }>;
  threatActorActivity: Array<{
    actor: string;
    count: number;
    avgConfidence: number;
  }>;
}

const ACTOR_COLORS = [
  "#ff3366", "#00d4ff", "#a855f7", "#ffd700", "#00ff88",
  "#ff8c00", "#00ffff", "#ff69b4", "#32cd32",
];

const SEVERITY_DOT: Record<string, string> = {
  critical: "bg-neon-red",
  high: "bg-neon-orange",
  medium: "bg-neon-yellow",
  low: "bg-neon-blue",
  info: "bg-cyber-400",
};

export default function ThreatIntelPanel({ data }: { data: ThreatIntelData | null }) {
  if (!data) {
    return (
      <div className="flex items-center justify-center h-96">
        <Globe className="w-16 h-16 text-cyber-500 mx-auto mb-4" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-gradient-to-r from-neon-blue/10 via-cyber-800 to-neon-green/10 rounded-xl border border-neon-blue/30 p-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-neon-blue/20 rounded-xl flex items-center justify-center">
            <Globe className="w-8 h-8 text-neon-blue" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Threat Intelligence Feed</h2>
            <p className="text-sm text-cyber-300 mt-1">
              Aggregated from CISA, FBI Flash, FS-ISAC, NCSC, ENISA, and partner banks
            </p>
          </div>
          <div className="ml-auto flex gap-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-white">{data.indicators.length}</p>
              <p className="text-xs text-cyber-300">Total IOCs</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-neon-purple">
                {data.indicators.filter((i) => i.isQuantumRelated).length}
              </p>
              <p className="text-xs text-cyber-300">Quantum Related</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-4">
        {/* Threat Actor Activity */}
        <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-5">
          <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <Users className="w-4 h-4 text-neon-red" />
            Threat Actor Activity
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart
              data={data.threatActorActivity}
              layout="vertical"
            >
              <CartesianGrid stroke="#1a2540" strokeDasharray="3 3" />
              <XAxis type="number" tick={{ fill: "#6b82b8", fontSize: 11 }} />
              <YAxis
                type="category"
                dataKey="actor"
                tick={{ fill: "#94a7d4", fontSize: 10 }}
                width={150}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#131b2e",
                  border: "1px solid #243054",
                  borderRadius: "8px",
                  color: "#e2e8f0",
                }}
              />
              <Bar dataKey="count" name="Indicators" radius={[0, 4, 4, 0]}>
                {data.threatActorActivity.map((_, i) => (
                  <Cell key={i} fill={ACTOR_COLORS[i % ACTOR_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Source Distribution */}
        <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-5">
          <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <Database className="w-4 h-4 text-neon-green" />
            Intelligence Sources
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data.sourceDistribution}>
              <CartesianGrid stroke="#1a2540" strokeDasharray="3 3" />
              <XAxis
                dataKey="source"
                tick={{ fill: "#6b82b8", fontSize: 10 }}
                angle={-20}
                textAnchor="end"
                height={50}
              />
              <YAxis tick={{ fill: "#6b82b8", fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#131b2e",
                  border: "1px solid #243054",
                  borderRadius: "8px",
                  color: "#e2e8f0",
                }}
              />
              <Bar dataKey="count" fill="#00ff88" radius={[4, 4, 0, 0]} name="Indicators" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* IOC Table */}
      <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 overflow-hidden">
        <div className="p-4 border-b border-cyber-700/50">
          <h3 className="text-sm font-semibold text-white">
            Indicators of Compromise (IOCs)
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-cyber-900 text-cyber-300 text-xs">
                <th className="px-4 py-2 text-left">Severity</th>
                <th className="px-4 py-2 text-left">Indicator</th>
                <th className="px-4 py-2 text-left">Type</th>
                <th className="px-4 py-2 text-left">Threat Actor</th>
                <th className="px-4 py-2 text-left">Source</th>
                <th className="px-4 py-2 text-left">Description</th>
                <th className="px-4 py-2 text-left">Confidence</th>
                <th className="px-4 py-2 text-left">Tags</th>
              </tr>
            </thead>
            <tbody>
              {data.indicators.slice(0, 20).map((ind) => (
                <tr
                  key={ind.id}
                  className="border-b border-cyber-700/30 hover:bg-cyber-700/20 transition-colors"
                >
                  <td className="px-4 py-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${SEVERITY_DOT[ind.severity] || "bg-cyber-400"}`} />
                      <span className="text-[10px] uppercase text-cyber-200">{ind.severity}</span>
                    </div>
                  </td>
                  <td className="px-4 py-2 font-mono text-xs text-neon-blue truncate max-w-40">
                    {ind.indicator}
                  </td>
                  <td className="px-4 py-2 text-xs text-cyber-200 capitalize">{ind.indicatorType}</td>
                  <td className="px-4 py-2 text-xs text-cyber-200">
                    {ind.threatActor || (
                      <span className="text-cyber-400">Unknown</span>
                    )}
                  </td>
                  <td className="px-4 py-2 text-xs text-cyber-300">{ind.source}</td>
                  <td className="px-4 py-2 text-xs text-cyber-300 truncate max-w-48">
                    {ind.description}
                  </td>
                  <td className="px-4 py-2 text-xs font-mono text-neon-green">
                    {(ind.confidence * 100).toFixed(0)}%
                  </td>
                  <td className="px-4 py-2">
                    <div className="flex gap-1 flex-wrap">
                      {ind.tags && (ind.tags as string[]).slice(0, 2).map((tag: string) => (
                        <span
                          key={tag}
                          className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                            tag === "quantum" || tag === "pqc"
                              ? "bg-neon-purple/20 text-neon-purple"
                              : "bg-cyber-700 text-cyber-300"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                      {ind.isQuantumRelated && (
                        <Atom className="w-3 h-3 text-neon-purple" />
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
