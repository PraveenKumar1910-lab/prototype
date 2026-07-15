"use client";

import { Atom, ShieldAlert, Lock, Unlock, ArrowRight } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

interface QuantumEvent {
  id: string;
  timestamp: string;
  eventType: string;
  encryptionAlgorithm: string;
  keyLength: number | null;
  isVulnerable: boolean;
  riskLevel: string;
  description: string;
  affectedSystem: string | null;
  dataClassification: string | null;
  estimatedDecryptionTimeline: string | null;
  recommendedMigration: string | null;
  harvestNowIndicator: boolean;
}

interface QuantumData {
  events: QuantumEvent[];
  algorithmSummary: Array<{
    algorithm: string;
    total: number;
    vulnerable: number;
    harvestRisk: number;
  }>;
  systemExposure: Array<{
    system: string;
    count: number;
    vulnerableCount: number;
  }>;
  dataClassificationRisk: Array<{
    classification: string;
    count: number;
  }>;
}

const DATA_COLORS = ["#ff3366", "#ff8c00", "#ffd700", "#00d4ff", "#00ff88", "#a855f7"];

export default function QuantumPanel({ data }: { data: QuantumData | null }) {
  if (!data) {
    return (
      <div className="flex items-center justify-center h-96">
        <Atom className="w-16 h-16 text-cyber-500 mx-auto mb-4" />
      </div>
    );
  }

  const vulnerableEvents = data.events.filter((e) => e.isVulnerable);
  const harvestNowEvents = data.events.filter((e) => e.harvestNowIndicator);
  const totalVulnerable = data.algorithmSummary.reduce((s, a) => s + (a.vulnerable || 0), 0);

  return (
    <div className="space-y-4">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-neon-purple/10 via-cyber-800 to-neon-red/10 rounded-xl border border-neon-purple/30 p-6 glow-purple">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-neon-purple/20 rounded-xl flex items-center justify-center">
            <Atom className="w-8 h-8 text-neon-purple" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-bold text-white">Quantum Risk Monitoring</h2>
            <p className="text-sm text-cyber-300 mt-1">
              Monitoring post-quantum cryptography readiness and Harvest-Now-Decrypt-Later (HNDL) attack indicators
            </p>
          </div>
          <div className="flex gap-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-neon-purple">{totalVulnerable}</p>
              <p className="text-xs text-cyber-300">Vulnerable</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-neon-red">{harvestNowEvents.length}</p>
              <p className="text-xs text-cyber-300">HNDL Detected</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-neon-green">
                {data.events.length - vulnerableEvents.length}
              </p>
              <p className="text-xs text-cyber-300">Quantum-Safe</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-4">
        {/* Algorithm Vulnerability */}
        <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-5">
          <h3 className="text-sm font-semibold text-white mb-3">
            Encryption Algorithm Vulnerability
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data.algorithmSummary}>
              <CartesianGrid stroke="#1a2540" strokeDasharray="3 3" />
              <XAxis
                dataKey="algorithm"
                tick={{ fill: "#6b82b8", fontSize: 10 }}
                angle={-30}
                textAnchor="end"
                height={60}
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
              <Bar dataKey="total" fill="#4a5f94" name="Total" radius={[4, 4, 0, 0]} />
              <Bar dataKey="vulnerable" fill="#ff3366" name="Vulnerable" radius={[4, 4, 0, 0]} />
              <Bar dataKey="harvestRisk" fill="#a855f7" name="Harvest Risk" radius={[4, 4, 0, 0]} />
              <Legend
                formatter={(value: string) => (
                  <span className="text-xs text-cyber-200">{value}</span>
                )}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Data Classification Risk */}
        <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-5">
          <h3 className="text-sm font-semibold text-white mb-3">
            Vulnerable Data by Classification
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={data.dataClassificationRisk}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                dataKey="count"
                nameKey="classification"
              >
                {data.dataClassificationRisk.map((_, i) => (
                  <Cell key={i} fill={DATA_COLORS[i % DATA_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#131b2e",
                  border: "1px solid #243054",
                  borderRadius: "8px",
                  color: "#e2e8f0",
                }}
              />
              <Legend
                formatter={(value: string) => (
                  <span className="text-xs text-cyber-200">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* System Exposure */}
      <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-5">
        <h3 className="text-sm font-semibold text-white mb-4">System Quantum Exposure</h3>
        <div className="grid grid-cols-2 gap-3">
          {data.systemExposure.map((sys) => {
            const vulnPercentage = sys.count > 0 ? ((sys.vulnerableCount || 0) / sys.count) * 100 : 0;
            return (
              <div
                key={sys.system}
                className={`bg-cyber-900 rounded-lg p-4 border ${
                  vulnPercentage > 50
                    ? "border-neon-red/30"
                    : vulnPercentage > 0
                    ? "border-neon-yellow/30"
                    : "border-neon-green/30"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {vulnPercentage > 50 ? (
                      <Unlock className="w-4 h-4 text-neon-red" />
                    ) : (
                      <Lock className="w-4 h-4 text-neon-green" />
                    )}
                    <span className="text-sm font-medium text-white">{sys.system}</span>
                  </div>
                  <span
                    className={`text-xs font-mono ${
                      vulnPercentage > 50 ? "text-neon-red" : "text-neon-green"
                    }`}
                  >
                    {vulnPercentage.toFixed(0)}% exposed
                  </span>
                </div>
                <div className="w-full bg-cyber-700 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{
                      width: `${vulnPercentage}%`,
                      backgroundColor: vulnPercentage > 50 ? "#ff3366" : vulnPercentage > 0 ? "#ffd700" : "#00ff88",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Migration Recommendations */}
      <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 overflow-hidden">
        <div className="p-4 border-b border-cyber-700/50 flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-neon-purple" />
          <h3 className="text-sm font-semibold text-white">
            Post-Quantum Cryptography Migration Status
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-cyber-900 text-cyber-300 text-xs">
                <th className="px-4 py-2 text-left">System</th>
                <th className="px-4 py-2 text-left">Current Algorithm</th>
                <th className="px-4 py-2 text-left">Status</th>
                <th className="px-4 py-2 text-left">Risk Level</th>
                <th className="px-4 py-2 text-left">Decryption Timeline</th>
                <th className="px-4 py-2 text-left">HNDL</th>
                <th className="px-4 py-2 text-left">Migration Path</th>
              </tr>
            </thead>
            <tbody>
              {data.events.slice(0, 15).map((event) => (
                <tr
                  key={event.id}
                  className="border-b border-cyber-700/30 hover:bg-cyber-700/20 transition-colors"
                >
                  <td className="px-4 py-2 text-xs text-white font-medium">
                    {event.affectedSystem}
                  </td>
                  <td className="px-4 py-2 font-mono text-xs text-cyber-200">
                    {event.encryptionAlgorithm}
                  </td>
                  <td className="px-4 py-2">
                    {event.isVulnerable ? (
                      <span className="text-[10px] font-bold text-neon-red bg-neon-red/20 px-1.5 py-0.5 rounded">
                        VULNERABLE
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-neon-green bg-neon-green/20 px-1.5 py-0.5 rounded">
                        SAFE
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-2">
                    <span
                      className="text-[10px] font-bold px-1.5 py-0.5 rounded capitalize"
                      style={{
                        color:
                          event.riskLevel === "critical"
                            ? "#ff3366"
                            : event.riskLevel === "high"
                            ? "#ff8c00"
                            : event.riskLevel === "medium"
                            ? "#ffd700"
                            : "#00d4ff",
                      }}
                    >
                      {event.riskLevel}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-xs text-cyber-300">
                    {event.estimatedDecryptionTimeline}
                  </td>
                  <td className="px-4 py-2">
                    {event.harvestNowIndicator && (
                      <span className="text-[9px] font-bold text-neon-purple bg-neon-purple/20 px-1.5 py-0.5 rounded animate-pulse-glow">
                        HNDL
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-2 text-xs text-neon-blue">
                    {event.recommendedMigration && event.isVulnerable && (
                      <div className="flex items-center gap-1">
                        <ArrowRight className="w-3 h-3" />
                        {event.recommendedMigration}
                      </div>
                    )}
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
