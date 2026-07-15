"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Shield,
  Brain,
  Target,
  CheckCircle2,
  Clock,
  XCircle,
  ArrowUpRight,
  Atom,
  Sparkles,
  TrendingUp,
  Fingerprint,
} from "lucide-react";

interface Alert {
  id: string;
  timestamp: string;
  title: string;
  description: string;
  severity: string;
  status: string;
  category: string;
  confidence: number;
  aiExplanation: string;
  mitreTactic: string | null;
  mitreAttackId: string | null;
  affectedAccounts: string[] | null;
  recommendedActions: string[] | null;
  falsePositiveProbability: number;
  quantumRiskIndicator: boolean;
}

interface AlertsData {
  alerts: Alert[];
  total: number;
}

const SEVERITY_STYLES: Record<string, string> = {
  critical: "bg-neon-red/20 text-neon-red border-neon-red/30",
  high: "bg-neon-orange/20 text-neon-orange border-neon-orange/30",
  medium: "bg-neon-yellow/20 text-neon-yellow border-neon-yellow/30",
  low: "bg-neon-blue/20 text-neon-blue border-neon-blue/30",
  info: "bg-cyber-400/20 text-cyber-300 border-cyber-400/30",
};

const STATUS_ICONS: Record<string, typeof CheckCircle2> = {
  new: AlertTriangle,
  investigating: Clock,
  resolved: CheckCircle2,
  false_positive: XCircle,
  escalated: ArrowUpRight,
};

export default function AlertsPanel({ data }: { data: AlertsData | null }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filterSeverity, setFilterSeverity] = useState<string>("");
  const [filterStatus, setFilterStatus] = useState<string>("");

  if (!data || data.alerts.length === 0) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <AlertTriangle className="w-16 h-16 text-cyber-500 mx-auto mb-4" />
          <p className="text-cyber-300 text-lg">No alerts available</p>
          <p className="text-cyber-400 text-sm mt-2">Load demo data to see correlated alerts</p>
        </div>
      </div>
    );
  }

  const filteredAlerts = data.alerts.filter((a) => {
    if (filterSeverity && a.severity !== filterSeverity) return false;
    if (filterStatus && a.status !== filterStatus) return false;
    return true;
  });

  const criticalCount = data.alerts.filter(a => a.severity === "critical").length;
  const quantumCount = data.alerts.filter(a => a.quantumRiskIndicator).length;

  return (
    <div className="space-y-4">
      {/* Stats Banner */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-cyber-300">Total Alerts</p>
            <AlertTriangle className="w-4 h-4 text-neon-blue" />
          </div>
          <p className="text-2xl font-bold text-white mt-1">{data.total}</p>
        </div>
        <div className="bg-cyber-800 rounded-xl border border-neon-red/30 p-4 glow-red">
          <div className="flex items-center justify-between">
            <p className="text-xs text-cyber-300">Critical</p>
            <div className="w-2 h-2 rounded-full bg-neon-red animate-pulse" />
          </div>
          <p className="text-2xl font-bold text-neon-red mt-1">{criticalCount}</p>
        </div>
        <div className="bg-cyber-800 rounded-xl border border-neon-purple/30 p-4 glow-purple">
          <div className="flex items-center justify-between">
            <p className="text-xs text-cyber-300">Quantum Risk</p>
            <Atom className="w-4 h-4 text-neon-purple" />
          </div>
          <p className="text-2xl font-bold text-neon-purple mt-1">{quantumCount}</p>
        </div>
        <div className="bg-cyber-800 rounded-xl border border-neon-green/30 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs text-cyber-300">Avg Confidence</p>
            <Brain className="w-4 h-4 text-neon-green" />
          </div>
          <p className="text-2xl font-bold text-neon-green mt-1">
            {(data.alerts.reduce((s, a) => s + a.confidence, 0) / data.alerts.length * 100).toFixed(0)}%
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 bg-cyber-800 rounded-xl border border-cyber-700/50 p-4">
        <div className="flex items-center gap-2">
          <span className="text-xs text-cyber-300 font-medium">Severity:</span>
          <select
            value={filterSeverity}
            onChange={(e) => setFilterSeverity(e.target.value)}
            className="bg-cyber-700 border border-cyber-600 text-cyber-100 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-neon-blue/50"
          >
            <option value="">All</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
            <option value="info">Info</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-cyber-300 font-medium">Status:</span>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-cyber-700 border border-cyber-600 text-cyber-100 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-neon-blue/50"
          >
            <option value="">All</option>
            <option value="new">New</option>
            <option value="investigating">Investigating</option>
            <option value="escalated">Escalated</option>
            <option value="resolved">Resolved</option>
            <option value="false_positive">False Positive</option>
          </select>
        </div>
        <div className="ml-auto text-xs text-cyber-400">
          Showing {filteredAlerts.length} of {data.total} alerts
        </div>
      </div>

      {/* Alert List */}
      <div className="space-y-3">
        {filteredAlerts.map((alert) => {
          const isExpanded = expandedId === alert.id;
          const StatusIcon = STATUS_ICONS[alert.status] || AlertTriangle;
          return (
            <div
              key={alert.id}
              className={`bg-cyber-800 rounded-xl border transition-all duration-300 overflow-hidden ${
                alert.severity === "critical"
                  ? "border-neon-red/40 glow-red"
                  : "border-cyber-700/50 hover:border-cyber-600/50"
              }`}
            >
              {/* Header */}
              <button
                onClick={() => setExpandedId(isExpanded ? null : alert.id)}
                className="w-full p-4 flex items-center gap-4 text-left"
              >
                <div className="flex-shrink-0">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded text-xs font-bold border ${
                      SEVERITY_STYLES[alert.severity]
                    }`}
                  >
                    {alert.severity.toUpperCase()}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-sm font-semibold text-white">
                      {alert.title}
                    </h3>
                    {alert.quantumRiskIndicator && (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-neon-purple bg-neon-purple/20 px-1.5 py-0.5 rounded animate-pulse-glow">
                        <Atom className="w-3 h-3" />
                        QUANTUM
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-cyber-300 truncate mt-1">
                    {alert.description}
                  </p>
                </div>

                <div className="flex items-center gap-6 flex-shrink-0">
                  <div className="text-right">
                    <div className="flex items-center gap-1.5">
                      <StatusIcon className={`w-3.5 h-3.5 ${
                        alert.status === "new" ? "text-neon-blue" :
                        alert.status === "investigating" ? "text-neon-yellow" :
                        alert.status === "escalated" ? "text-neon-red" :
                        alert.status === "resolved" ? "text-neon-green" : "text-cyber-400"
                      }`} />
                      <span className="text-xs text-cyber-200 capitalize">
                        {alert.status.replace(/_/g, " ")}
                      </span>
                    </div>
                    <p className="text-[10px] text-cyber-400 mt-0.5 font-mono">
                      {new Date(alert.timestamp).toLocaleString()}
                    </p>
                  </div>

                  <div className="text-right w-16">
                    <div className="relative h-10 w-10">
                      <svg viewBox="0 0 36 36" className="w-full h-full">
                        <circle
                          cx="18"
                          cy="18"
                          r="15"
                          fill="none"
                          stroke="#1e2a52"
                          strokeWidth="3"
                        />
                        <circle
                          cx="18"
                          cy="18"
                          r="15"
                          fill="none"
                          stroke={alert.confidence > 0.8 ? "#00ff88" : alert.confidence > 0.5 ? "#ffd700" : "#ff8c00"}
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeDasharray={`${alert.confidence * 94} 94`}
                          transform="rotate(-90 18 18)"
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white">
                        {(alert.confidence * 100).toFixed(0)}
                      </span>
                    </div>
                  </div>

                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-cyber-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-cyber-400" />
                  )}
                </div>
              </button>

              {/* Expanded Details */}
              {isExpanded && (
                <div className="px-4 pb-4 border-t border-cyber-700/50 pt-4 space-y-4 animate-count">
                  {/* AI Explanation */}
                  <div className="bg-gradient-to-r from-neon-green/5 via-cyber-900 to-neon-blue/5 rounded-xl p-5 border border-neon-green/20">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="w-5 h-5 text-neon-green" />
                      <span className="text-sm font-bold text-neon-green">
                        AI Explanation (Explainable AI)
                      </span>
                    </div>
                    <p className="text-sm text-cyber-200 leading-relaxed">
                      {alert.aiExplanation}
                    </p>
                  </div>

                  {/* MITRE ATT&CK */}
                  {alert.mitreTactic && (
                    <div className="flex items-center gap-4 bg-cyber-900/50 rounded-lg p-3">
                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4 text-neon-blue" />
                        <span className="text-xs text-cyber-300">MITRE ATT&CK:</span>
                      </div>
                      <span className="text-xs font-mono text-neon-blue bg-neon-blue/10 px-2 py-1 rounded">
                        {alert.mitreAttackId}
                      </span>
                      <span className="text-xs text-white font-medium">
                        {alert.mitreTactic}
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-3 gap-4">
                    {/* Confidence Analysis */}
                    <div className="bg-cyber-900 rounded-xl p-4 border border-cyber-700/30">
                      <div className="flex items-center gap-2 mb-3">
                        <TrendingUp className="w-4 h-4 text-neon-green" />
                        <p className="text-xs text-cyber-300">Confidence Analysis</p>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-cyber-400">AI Confidence</span>
                            <span className="text-neon-green font-mono">{(alert.confidence * 100).toFixed(1)}%</span>
                          </div>
                          <div className="w-full bg-cyber-700 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-neon-green to-neon-blue h-2 rounded-full transition-all"
                              style={{ width: `${alert.confidence * 100}%` }}
                            />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-cyber-400">False Positive Risk</span>
                            <span className="text-neon-yellow font-mono">{(alert.falsePositiveProbability * 100).toFixed(1)}%</span>
                          </div>
                          <div className="w-full bg-cyber-700 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-neon-green via-neon-yellow to-neon-red h-2 rounded-full"
                              style={{ width: `${alert.falsePositiveProbability * 100}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Category */}
                    <div className="bg-cyber-900 rounded-xl p-4 border border-cyber-700/30">
                      <div className="flex items-center gap-2 mb-3">
                        <Fingerprint className="w-4 h-4 text-neon-purple" />
                        <p className="text-xs text-cyber-300">Threat Classification</p>
                      </div>
                      <p className="text-sm font-semibold text-white capitalize mb-3">
                        {alert.category.replace(/_/g, " ")}
                      </p>
                      {alert.affectedAccounts && (alert.affectedAccounts as string[]).length > 0 && (
                        <div>
                          <p className="text-[10px] text-cyber-400 mb-1.5">Affected Accounts:</p>
                          <div className="flex flex-wrap gap-1">
                            {(alert.affectedAccounts as string[]).map((acc: string) => (
                              <span
                                key={acc}
                                className="text-[10px] font-mono text-neon-blue bg-neon-blue/10 px-2 py-0.5 rounded"
                              >
                                {acc}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Recommended Actions */}
                    <div className="bg-cyber-900 rounded-xl p-4 border border-cyber-700/30">
                      <div className="flex items-center gap-2 mb-3">
                        <Shield className="w-4 h-4 text-neon-blue" />
                        <p className="text-xs text-cyber-300">Recommended Actions</p>
                      </div>
                      {alert.recommendedActions && (alert.recommendedActions as string[]).length > 0 ? (
                        <ul className="space-y-1.5">
                          {(alert.recommendedActions as string[]).map((action: string, i: number) => (
                            <li
                              key={i}
                              className="text-xs text-cyber-200 flex items-start gap-2"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-neon-green flex-shrink-0 mt-0.5" />
                              {action}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-xs text-cyber-400">No specific actions recommended</p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
