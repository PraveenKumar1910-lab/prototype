"use client";

import { useState, useEffect } from "react";
import {
  Shield,
  AlertTriangle,
  Activity,
  CreditCard,
  Atom,
  TrendingUp,
  TrendingDown,
  Brain,
  Eye,
  Globe,
  Zap,
  Clock,
} from "lucide-react";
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
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  Legend,
} from "recharts";

interface DashboardData {
  summary: {
    totalTelemetryEvents: number;
    totalTransactions: number;
    totalAlerts: number;
    criticalAlerts: number;
    activeAlerts: number;
    flaggedTransactions: number;
    quantumVulnerabilities: number;
    harvestNowDetections: number;
    avgConfidence: number;
    avgFalsePositive: number;
  };
  severityDistribution: Array<{ severity: string; count: number }>;
  categoryDistribution: Array<{ category: string; count: number }>;
  statusDistribution: Array<{ status: string; count: number }>;
  metrics: Array<{
    metricName: string;
    metricValue: number;
    metricCategory: string;
    timestamp: string;
  }>;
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

// Animated number component
function AnimatedNumber({ value, suffix = "", prefix = "" }: { value: number; suffix?: string; prefix?: string }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const duration = 1000;
    const steps = 30;
    const increment = value / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  return <>{prefix}{displayValue.toLocaleString()}{suffix}</>;
}

export default function OverviewDashboard({ data }: { data: DashboardData | null }) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!data) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <Shield className="w-16 h-16 text-cyber-500 mx-auto mb-4 animate-pulse" />
          <p className="text-cyber-300 text-lg">Initializing Security Operations Center...</p>
          <p className="text-cyber-400 text-sm mt-2">Loading threat intelligence data</p>
        </div>
      </div>
    );
  }

  const { summary, severityDistribution, categoryDistribution, statusDistribution, metrics } = data;

  // Process metrics for time series
  const dailyMetrics = new Map<string, Record<string, number>>();
  metrics.forEach((m) => {
    const date = new Date(m.timestamp).toLocaleDateString("en-US", { month: "short", day: "numeric" });
    if (!dailyMetrics.has(date)) dailyMetrics.set(date, {});
    const entry = dailyMetrics.get(date)!;
    entry[m.metricName] = m.metricValue;
  });
  const timeSeriesData = Array.from(dailyMetrics.entries())
    .map(([date, values]) => ({ date, ...values }))
    .reverse()
    .slice(0, 14);

  const categoryRadarData = categoryDistribution.map((c) => ({
    category: c.category.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()).slice(0, 12),
    count: c.count,
  }));

  const overallRiskScore = Math.min(100, 
    (summary.criticalAlerts * 12) + 
    (summary.activeAlerts * 2) + 
    (summary.quantumVulnerabilities * 4)
  );

  return (
    <div className="space-y-6">
      {/* Live Status Banner */}
      <div className="bg-gradient-to-r from-neon-green/10 via-cyber-800 to-neon-blue/10 rounded-xl border border-neon-green/30 p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-neon-green animate-pulse" />
            <span className="text-sm font-bold text-neon-green">LIVE MONITORING</span>
          </div>
          <div className="h-4 w-px bg-cyber-600" />
          <div className="flex items-center gap-2 text-sm text-cyber-300">
            <Clock className="w-4 h-4" />
            {currentTime.toLocaleTimeString()}
          </div>
        </div>
        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-neon-yellow" />
            <span className="text-cyber-300">Last correlation: <span className="text-neon-blue font-mono">2s ago</span></span>
          </div>
          <div className="flex items-center gap-2">
            <Brain className="w-4 h-4 text-neon-green" />
            <span className="text-cyber-300">AI Engine: <span className="text-neon-green font-mono">ACTIVE</span></span>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-5 gap-4">
        {/* Overall Risk */}
        <div className={`bg-cyber-800 rounded-xl border p-5 relative overflow-hidden ${
          overallRiskScore > 60 ? "border-neon-red/30 glow-red" : overallRiskScore > 30 ? "border-neon-yellow/30 glow-yellow" : "border-neon-green/30 glow-green"
        }`}>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Shield className={`w-5 h-5 ${overallRiskScore > 60 ? "text-neon-red" : overallRiskScore > 30 ? "text-neon-yellow" : "text-neon-green"}`} />
              <span className="text-xs text-cyber-300">Risk Level</span>
            </div>
            <p className={`text-3xl font-bold ${overallRiskScore > 60 ? "text-neon-red text-glow-red" : overallRiskScore > 30 ? "text-neon-yellow" : "text-neon-green text-glow-green"}`}>
              {overallRiskScore > 60 ? "HIGH" : overallRiskScore > 30 ? "ELEVATED" : "MODERATE"}
            </p>
            <div className="w-full bg-cyber-700 rounded-full h-1.5 mt-3">
              <div
                className={`h-1.5 rounded-full transition-all ${
                  overallRiskScore > 60 ? "bg-neon-red" : overallRiskScore > 30 ? "bg-neon-yellow" : "bg-neon-green"
                }`}
                style={{ width: `${overallRiskScore}%` }}
              />
            </div>
          </div>
        </div>

        <KPICard
          title="Active Alerts"
          value={summary.activeAlerts}
          subtitle={`${summary.criticalAlerts} critical`}
          icon={AlertTriangle}
          color="red"
          trend={-12}
        />
        <KPICard
          title="Telemetry Events"
          value={summary.totalTelemetryEvents}
          subtitle="Last 30 days"
          icon={Activity}
          color="blue"
          trend={8}
        />
        <KPICard
          title="Flagged Tx"
          value={summary.flaggedTransactions}
          subtitle={`of ${summary.totalTransactions} total`}
          icon={CreditCard}
          color="yellow"
          trend={-5}
        />
        <KPICard
          title="Quantum Vuln"
          value={summary.quantumVulnerabilities}
          subtitle={`${summary.harvestNowDetections} HNDL`}
          icon={Atom}
          color="purple"
          trend={15}
        />
      </div>

      {/* AI Performance + Threat Status */}
      <div className="grid grid-cols-3 gap-4">
        {/* AI Engine Status */}
        <div className="bg-cyber-800 rounded-xl border border-neon-green/20 p-5 glow-green relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-neon-green/5 rounded-full blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <Brain className="w-5 h-5 text-neon-green" />
              <h3 className="text-sm font-semibold text-white">AI Correlation Engine</h3>
              <span className="ml-auto text-[10px] font-bold text-neon-green bg-neon-green/20 px-2 py-0.5 rounded-full">ONLINE</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-2xl font-bold text-neon-green text-glow-green">
                  <AnimatedNumber value={Math.round((summary.avgConfidence || 0) * 100)} suffix="%" />
                </p>
                <p className="text-xs text-cyber-300">Avg Confidence</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-neon-blue">
                  <AnimatedNumber value={Math.round((summary.avgFalsePositive || 0) * 100)} suffix="%" />
                </p>
                <p className="text-xs text-cyber-300">False Positive Rate</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-cyber-700/50">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-cyber-300">Model Accuracy</span>
                <span className="text-neon-green font-mono">
                  {(100 - (summary.avgFalsePositive || 0) * 100).toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-cyber-700 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-neon-green to-neon-blue h-2 rounded-full transition-all"
                  style={{ width: `${100 - (summary.avgFalsePositive || 0) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Alert Status */}
        <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-5">
          <div className="flex items-center gap-2 mb-4">
            <Eye className="w-5 h-5 text-neon-blue" />
            <h3 className="text-sm font-semibold text-white">Alert Status</h3>
          </div>
          <div className="space-y-2.5">
            {statusDistribution.map((s) => {
              const total = statusDistribution.reduce((sum, x) => sum + x.count, 0);
              const percentage = (s.count / total) * 100;
              return (
                <div key={s.status}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          s.status === "new"
                            ? "bg-neon-blue animate-pulse"
                            : s.status === "investigating"
                            ? "bg-neon-yellow"
                            : s.status === "escalated"
                            ? "bg-neon-red animate-pulse"
                            : s.status === "resolved"
                            ? "bg-neon-green"
                            : "bg-cyber-400"
                        }`}
                      />
                      <span className="text-xs text-cyber-200 capitalize">
                        {s.status.replace(/_/g, " ")}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-white">{s.count}</span>
                  </div>
                  <div className="w-full bg-cyber-700 rounded-full h-1">
                    <div
                      className={`h-1 rounded-full transition-all ${
                        s.status === "new"
                          ? "bg-neon-blue"
                          : s.status === "investigating"
                          ? "bg-neon-yellow"
                          : s.status === "escalated"
                          ? "bg-neon-red"
                          : s.status === "resolved"
                          ? "bg-neon-green"
                          : "bg-cyber-400"
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quantum Threat Gauge */}
        <div className="bg-cyber-800 rounded-xl border border-neon-purple/20 p-5 glow-purple relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-neon-purple/5 rounded-full blur-3xl" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <Atom className="w-5 h-5 text-neon-purple" />
              <h3 className="text-sm font-semibold text-white">Quantum Threat Level</h3>
            </div>
            <div className="flex items-center justify-center">
              <div className="relative w-32 h-32">
                <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="#1a2540" strokeWidth="8" />
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="url(#quantumGradient)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${Math.min((summary.quantumVulnerabilities / 25) * 314, 314)} 314`}
                    className="transition-all duration-1000"
                  />
                  <defs>
                    <linearGradient id="quantumGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#a855f7" />
                      <stop offset="100%" stopColor="#ff3366" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-white">
                    <AnimatedNumber value={summary.quantumVulnerabilities} />
                  </span>
                  <span className="text-[9px] text-cyber-300 uppercase">Vulnerable</span>
                </div>
              </div>
            </div>
            <p className="text-center text-xs text-cyber-300 mt-2">
              <span className="text-neon-red font-bold">{summary.harvestNowDetections}</span> HNDL Attack Indicators
            </p>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-2 gap-4">
        {/* Severity Distribution */}
        <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-5">
          <h3 className="text-sm font-semibold text-white mb-4">Alert Severity Distribution</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={severityDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={3}
                dataKey="count"
                nameKey="severity"
              >
                {severityDistribution.map((entry) => (
                  <Cell
                    key={entry.severity}
                    fill={SEVERITY_COLORS[entry.severity] || "#6b82b8"}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f1629",
                  border: "1px solid #1e2a52",
                  borderRadius: "8px",
                  color: "#e2e8f0",
                }}
              />
              <Legend
                formatter={(value: string) => (
                  <span className="text-xs capitalize text-cyber-200">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Threat Category Radar */}
        <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-5">
          <h3 className="text-sm font-semibold text-white mb-4">Threat Category Analysis</h3>
          <ResponsiveContainer width="100%" height={240}>
            <RadarChart data={categoryRadarData}>
              <PolarGrid stroke="#1e2a52" />
              <PolarAngleAxis
                dataKey="category"
                tick={{ fill: "#8299d4", fontSize: 9 }}
              />
              <Radar
                dataKey="count"
                stroke="#00d4ff"
                fill="#00d4ff"
                fillOpacity={0.2}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f1629",
                  border: "1px solid #1e2a52",
                  borderRadius: "8px",
                  color: "#e2e8f0",
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Time Series */}
      <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-5">
        <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
          <Activity className="w-4 h-4 text-neon-blue" />
          30-Day Telemetry & Threat Trend
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={timeSeriesData}>
            <defs>
              <linearGradient id="gradEvents" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradThreats" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ff3366" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#ff3366" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#1e2a52" strokeDasharray="3 3" />
            <XAxis dataKey="date" tick={{ fill: "#5a73b5", fontSize: 11 }} />
            <YAxis tick={{ fill: "#5a73b5", fontSize: 11 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#0f1629",
                border: "1px solid #1e2a52",
                borderRadius: "8px",
                color: "#e2e8f0",
              }}
            />
            <Area
              type="monotone"
              dataKey="total_events"
              stroke="#00d4ff"
              strokeWidth={2}
              fill="url(#gradEvents)"
              name="Total Events"
            />
            <Area
              type="monotone"
              dataKey="blocked_threats"
              stroke="#ff3366"
              strokeWidth={2}
              fill="url(#gradThreats)"
              name="Blocked Threats"
            />
            <Legend formatter={(value: string) => <span className="text-xs text-cyber-200">{value}</span>} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Category Bar Chart */}
      <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-5">
        <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
          <Globe className="w-4 h-4 text-neon-purple" />
          Alerts by Threat Category
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart
            data={categoryDistribution.map((c) => ({
              ...c,
              category: c.category.replace(/_/g, " "),
            }))}
          >
            <CartesianGrid stroke="#1e2a52" strokeDasharray="3 3" />
            <XAxis
              dataKey="category"
              tick={{ fill: "#5a73b5", fontSize: 10 }}
              angle={-25}
              textAnchor="end"
              height={60}
            />
            <YAxis tick={{ fill: "#5a73b5", fontSize: 11 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#0f1629",
                border: "1px solid #1e2a52",
                borderRadius: "8px",
                color: "#e2e8f0",
              }}
            />
            <Bar dataKey="count" radius={[4, 4, 0, 0]}>
              {categoryDistribution.map((_, i) => (
                <Cell key={i} fill={CATEGORY_COLORS[i % CATEGORY_COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function KPICard({
  title,
  value,
  subtitle,
  icon: Icon,
  color,
  trend,
}: {
  title: string;
  value: number;
  subtitle: string;
  icon: typeof Shield;
  color: "red" | "blue" | "yellow" | "purple" | "green";
  trend: number;
}) {
  const colorClasses = {
    red: "text-neon-red border-neon-red/20 glow-red",
    blue: "text-neon-blue border-neon-blue/20 glow-blue",
    yellow: "text-neon-yellow border-neon-yellow/20 glow-yellow",
    purple: "text-neon-purple border-neon-purple/20 glow-purple",
    green: "text-neon-green border-neon-green/20 glow-green",
  };

  const iconColor = {
    red: "text-neon-red",
    blue: "text-neon-blue",
    yellow: "text-neon-yellow",
    purple: "text-neon-purple",
    green: "text-neon-green",
  };

  return (
    <div className={`bg-cyber-800 rounded-xl border p-5 ${colorClasses[color]}`}>
      <div className="flex items-center justify-between mb-3">
        <Icon className={`w-5 h-5 ${iconColor[color]}`} />
        <div className={`flex items-center gap-1 text-xs font-mono ${trend > 0 ? "text-neon-red" : "text-neon-green"}`}>
          {trend > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {Math.abs(trend)}%
        </div>
      </div>
      <p className="text-3xl font-bold text-white">
        <AnimatedNumber value={value} />
      </p>
      <p className="text-xs text-cyber-300 mt-1">{subtitle}</p>
    </div>
  );
}
