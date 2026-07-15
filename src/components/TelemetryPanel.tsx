"use client";

import { Activity, Globe, Wifi } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ScatterChart,
  Scatter,
  ZAxis,
} from "recharts";

interface TelemetryEvent {
  id: string;
  timestamp: string;
  sourceIp: string;
  destinationIp: string | null;
  eventType: string;
  severity: string;
  category: string;
  description: string;
  geoLocation: string | null;
  protocol: string | null;
  port: number | null;
  bytesTransferred: number | null;
  encryptionType: string | null;
  quantumVulnerable: boolean | null;
  confidence: number | null;
}

interface TelemetryData {
  events: TelemetryEvent[];
  categoryStats: Array<{ category: string; count: number; avgConfidence: number }>;
  geoStats: Array<{ location: string; count: number }>;
}

const SEVERITY_COLORS: Record<string, string> = {
  critical: "#ff3366",
  high: "#ff8c00",
  medium: "#ffd700",
  low: "#00d4ff",
  info: "#6b82b8",
};

const CATEGORY_COLORS = [
  "#00ff88", "#00d4ff", "#a855f7", "#ff3366", "#ffd700",
  "#ff8c00", "#00ffff", "#ff69b4", "#32cd32", "#9370db",
];

export default function TelemetryPanel({ data }: { data: TelemetryData | null }) {
  if (!data) {
    return (
      <div className="flex items-center justify-center h-96">
        <Activity className="w-16 h-16 text-cyber-500 mx-auto mb-4" />
        <p className="text-cyber-300">Loading telemetry...</p>
      </div>
    );
  }

  const scatterData = data.events.slice(0, 50).map((e) => ({
    x: e.port || 0,
    y: e.bytesTransferred || 0,
    z: (e.confidence || 0.5) * 100,
    name: e.eventType,
    severity: e.severity,
  }));

  return (
    <div className="space-y-4">
      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-5">
          <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <Globe className="w-4 h-4 text-neon-blue" />
            Top Source Locations
          </h3>
          <div className="space-y-2">
            {data.geoStats.slice(0, 6).map((g) => (
              <div key={g.location} className="flex items-center justify-between">
                <span className="text-xs text-cyber-200">{g.location}</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 bg-cyber-700 rounded-full h-1.5">
                    <div
                      className="bg-neon-blue h-1.5 rounded-full"
                      style={{ width: `${(g.count / data.geoStats[0].count) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono text-cyber-300 w-6 text-right">{g.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-5 col-span-2">
          <h3 className="text-sm font-semibold text-white mb-3">Events by Category</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart
              data={data.categoryStats.map((c) => ({
                ...c,
                category: c.category.replace(/_/g, " "),
              }))}
              layout="vertical"
            >
              <CartesianGrid stroke="#1a2540" strokeDasharray="3 3" />
              <XAxis type="number" tick={{ fill: "#6b82b8", fontSize: 11 }} />
              <YAxis
                type="category"
                dataKey="category"
                tick={{ fill: "#94a7d4", fontSize: 10 }}
                width={120}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#131b2e",
                  border: "1px solid #243054",
                  borderRadius: "8px",
                  color: "#e2e8f0",
                }}
              />
              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {data.categoryStats.map((_, i) => (
                  <Cell key={i} fill={CATEGORY_COLORS[i % CATEGORY_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Network scatter */}
      <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-5">
        <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
          <Wifi className="w-4 h-4 text-neon-green" />
          Network Traffic Analysis (Port vs Bytes Transferred)
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <ScatterChart>
            <CartesianGrid stroke="#1a2540" strokeDasharray="3 3" />
            <XAxis dataKey="x" name="Port" tick={{ fill: "#6b82b8", fontSize: 11 }} />
            <YAxis dataKey="y" name="Bytes" tick={{ fill: "#6b82b8", fontSize: 11 }} />
            <ZAxis dataKey="z" range={[20, 200]} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#131b2e",
                border: "1px solid #243054",
                borderRadius: "8px",
                color: "#e2e8f0",
              }}
              formatter={(value: unknown, name: unknown) => {
                if (String(name) === "Bytes") return [Number(value).toLocaleString(), "Bytes Transferred"];
                return [String(value), String(name)];
              }}
            />
            <Scatter data={scatterData} fill="#00d4ff">
              {scatterData.map((entry, i) => (
                <Cell key={i} fill={SEVERITY_COLORS[entry.severity] || "#00d4ff"} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      {/* Event Log Table */}
      <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 overflow-hidden">
        <div className="p-4 border-b border-cyber-700/50">
          <h3 className="text-sm font-semibold text-white">Recent Telemetry Events</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-cyber-900 text-cyber-300 text-xs">
                <th className="px-4 py-2 text-left">Timestamp</th>
                <th className="px-4 py-2 text-left">Source IP</th>
                <th className="px-4 py-2 text-left">Type</th>
                <th className="px-4 py-2 text-left">Severity</th>
                <th className="px-4 py-2 text-left">Category</th>
                <th className="px-4 py-2 text-left">Protocol</th>
                <th className="px-4 py-2 text-left">Encryption</th>
                <th className="px-4 py-2 text-left">QV</th>
                <th className="px-4 py-2 text-left">Confidence</th>
              </tr>
            </thead>
            <tbody>
              {data.events.slice(0, 20).map((event) => (
                <tr
                  key={event.id}
                  className="border-b border-cyber-700/30 hover:bg-cyber-700/20 transition-colors"
                >
                  <td className="px-4 py-2 text-[11px] font-mono text-cyber-300">
                    {new Date(event.timestamp).toLocaleString()}
                  </td>
                  <td className="px-4 py-2 font-mono text-xs text-cyber-200">
                    {event.sourceIp}
                  </td>
                  <td className="px-4 py-2 text-xs text-cyber-200">
                    {event.eventType.replace(/_/g, " ")}
                  </td>
                  <td className="px-4 py-2">
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        SEVERITY_COLORS[event.severity]
                          ? ""
                          : ""
                      }`}
                      style={{ color: SEVERITY_COLORS[event.severity] }}
                    >
                      {event.severity.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-xs text-cyber-200 capitalize">
                    {event.category.replace(/_/g, " ")}
                  </td>
                  <td className="px-4 py-2 text-xs font-mono text-cyber-300">
                    {event.protocol}
                  </td>
                  <td className="px-4 py-2 text-xs font-mono text-cyber-300">
                    {event.encryptionType}
                  </td>
                  <td className="px-4 py-2">
                    {event.quantumVulnerable && (
                      <span className="text-[9px] font-bold text-neon-purple bg-neon-purple/20 px-1 py-0.5 rounded">
                        QV
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-2 text-xs font-mono text-neon-green">
                    {((event.confidence || 0) * 100).toFixed(0)}%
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
