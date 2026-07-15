"use client";

import {
  Brain,
  Cpu,
  GitBranch,
  Layers,
  Target,
  TrendingDown,
  CheckCircle2,
  Zap,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  Legend,
} from "recharts";

interface DashboardData {
  summary: {
    avgConfidence: number;
    avgFalsePositive: number;
    totalAlerts: number;
    activeAlerts: number;
  };
  metrics: Array<{
    metricName: string;
    metricValue: number;
    metricCategory: string;
    timestamp: string;
  }>;
  categoryDistribution: Array<{ category: string; count: number }>;
}

const modelPerformanceData = [
  {
    model: "Anomaly Detection",
    precision: 94,
    recall: 91,
    f1Score: 92,
    accuracy: 93,
  },
  {
    model: "Fraud Classifier",
    precision: 96,
    recall: 88,
    f1Score: 92,
    accuracy: 95,
  },
  {
    model: "Behavioral UEBA",
    precision: 89,
    recall: 93,
    f1Score: 91,
    accuracy: 90,
  },
  {
    model: "Quantum Risk Detector",
    precision: 97,
    recall: 85,
    f1Score: 91,
    accuracy: 94,
  },
  {
    model: "Correlation Engine",
    precision: 92,
    recall: 90,
    f1Score: 91,
    accuracy: 91,
  },
];

const radarData = [
  { metric: "Precision", value: 94 },
  { metric: "Recall", value: 89 },
  { metric: "F1 Score", value: 91 },
  { metric: "Accuracy", value: 93 },
  { metric: "Speed", value: 97 },
  { metric: "Coverage", value: 86 },
];

const explainabilityFeatures = [
  {
    name: "SHAP Value Analysis",
    description: "Feature importance attribution for each prediction using SHapley Additive exPlanations",
    status: "active",
  },
  {
    name: "Decision Path Visualization",
    description: "Visual representation of model decision trees and neural pathways for each alert",
    status: "active",
  },
  {
    name: "Counterfactual Explanations",
    description: "Shows what changes would alter the prediction outcome, enabling actionable insights",
    status: "active",
  },
  {
    name: "Confidence Calibration",
    description: "Platt scaling and isotonic regression ensure probability estimates are well-calibrated",
    status: "active",
  },
  {
    name: "Multi-Model Ensemble Voting",
    description: "Combines predictions from multiple models with weighted voting for robust detection",
    status: "active",
  },
  {
    name: "Temporal Pattern Attribution",
    description: "Identifies which time-series features contributed most to threat correlation",
    status: "beta",
  },
];

export default function AIEnginePanel({ data }: { data: DashboardData | null }) {
  // Process metrics for AI performance trend
  const aiMetrics = new Map<string, Record<string, number>>();
  if (data?.metrics) {
    data.metrics
      .filter((m) => m.metricCategory === "ai_performance")
      .forEach((m) => {
        const date = new Date(m.timestamp).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        });
        if (!aiMetrics.has(date)) aiMetrics.set(date, {});
        const entry = aiMetrics.get(date)!;
        entry[m.metricName] = m.metricValue;
      });
  }
  const aiTrendData = Array.from(aiMetrics.entries())
    .map(([date, values]) => ({
      date,
      falsePositiveRate: ((values.false_positive_rate || 0) * 100),
      correlationAccuracy: ((values.correlation_accuracy || 0) * 100),
    }))
    .reverse()
    .slice(0, 14);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-gradient-to-r from-neon-green/10 via-cyber-800 to-neon-blue/10 rounded-xl border border-neon-green/30 p-6 glow-green">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-neon-green/20 rounded-xl flex items-center justify-center">
            <Brain className="w-8 h-8 text-neon-green" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-bold text-white">AI Correlation Engine</h2>
            <p className="text-sm text-cyber-300 mt-1">
              Explainable AI-driven threat intelligence with multi-model ensemble for proactive detection
            </p>
          </div>
          <div className="flex gap-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-neon-green">
                {data ? ((data.summary.avgConfidence || 0) * 100).toFixed(1) : "—"}%
              </p>
              <p className="text-xs text-cyber-300">Avg Confidence</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-neon-blue">
                {data ? ((data.summary.avgFalsePositive || 0) * 100).toFixed(1) : "—"}%
              </p>
              <p className="text-xs text-cyber-300">FP Rate</p>
            </div>
          </div>
        </div>
      </div>

      {/* Architecture */}
      <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-5">
        <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
          <Layers className="w-4 h-4 text-neon-blue" />
          AI Pipeline Architecture
        </h3>
        <div className="flex items-center justify-between gap-2">
          {[
            { step: "Data Ingestion", desc: "Telemetry + Transactions", icon: Cpu, color: "text-neon-blue" },
            { step: "Feature Engineering", desc: "Real-time extraction", icon: GitBranch, color: "text-neon-purple" },
            { step: "Anomaly Detection", desc: "Isolation Forest + AE", icon: Target, color: "text-neon-yellow" },
            { step: "Correlation Engine", desc: "Graph-based linking", icon: Layers, color: "text-neon-orange" },
            { step: "XAI Classification", desc: "SHAP + Ensemble", icon: Brain, color: "text-neon-green" },
            { step: "Alert Generation", desc: "Ranked & Explained", icon: Zap, color: "text-neon-red" },
          ].map((item, i) => (
            <div key={item.step} className="flex items-center gap-2 flex-1">
              <div className="bg-cyber-900 rounded-lg p-3 flex-1 border border-cyber-700/50 text-center">
                <item.icon className={`w-5 h-5 mx-auto mb-1.5 ${item.color}`} />
                <p className="text-xs font-semibold text-white">{item.step}</p>
                <p className="text-[9px] text-cyber-400 mt-0.5">{item.desc}</p>
              </div>
              {i < 5 && (
                <div className="text-cyber-500 flex-shrink-0">→</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Performance Charts */}
      <div className="grid grid-cols-2 gap-4">
        {/* AI Performance Trend */}
        <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-5">
          <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <TrendingDown className="w-4 h-4 text-neon-green" />
            False Positive Rate Trend
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={aiTrendData}>
              <CartesianGrid stroke="#1a2540" strokeDasharray="3 3" />
              <XAxis dataKey="date" tick={{ fill: "#6b82b8", fontSize: 10 }} />
              <YAxis
                tick={{ fill: "#6b82b8", fontSize: 11 }}
                domain={[0, 15]}
                tickFormatter={(v: number) => `${v}%`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#131b2e",
                  border: "1px solid #243054",
                  borderRadius: "8px",
                  color: "#e2e8f0",
                }}
                formatter={(value: unknown) => [`${Number(value).toFixed(1)}%`]}
              />
              <Line
                type="monotone"
                dataKey="falsePositiveRate"
                stroke="#ff3366"
                strokeWidth={2}
                dot={false}
                name="False Positive Rate"
              />
              <Line
                type="monotone"
                dataKey="correlationAccuracy"
                stroke="#00ff88"
                strokeWidth={2}
                dot={false}
                name="Correlation Accuracy"
              />
              <Legend
                formatter={(value: string) => <span className="text-xs text-cyber-200">{value}</span>}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Model Performance Radar */}
        <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-5">
          <h3 className="text-sm font-semibold text-white mb-3">
            Ensemble Model Performance
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#243054" />
              <PolarAngleAxis dataKey="metric" tick={{ fill: "#94a7d4", fontSize: 11 }} />
              <Radar
                dataKey="value"
                stroke="#00ff88"
                fill="#00ff88"
                fillOpacity={0.2}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#131b2e",
                  border: "1px solid #243054",
                  borderRadius: "8px",
                  color: "#e2e8f0",
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Model Details Table */}
      <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 overflow-hidden">
        <div className="p-4 border-b border-cyber-700/50">
          <h3 className="text-sm font-semibold text-white">Individual Model Performance</h3>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-cyber-900 text-cyber-300 text-xs">
              <th className="px-4 py-2 text-left">Model</th>
              <th className="px-4 py-2 text-center">Precision</th>
              <th className="px-4 py-2 text-center">Recall</th>
              <th className="px-4 py-2 text-center">F1 Score</th>
              <th className="px-4 py-2 text-center">Accuracy</th>
              <th className="px-4 py-2 text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {modelPerformanceData.map((model) => (
              <tr
                key={model.model}
                className="border-b border-cyber-700/30 hover:bg-cyber-700/20"
              >
                <td className="px-4 py-3 text-white font-medium">{model.model}</td>
                <td className="px-4 py-3 text-center">
                  <MetricBadge value={model.precision} />
                </td>
                <td className="px-4 py-3 text-center">
                  <MetricBadge value={model.recall} />
                </td>
                <td className="px-4 py-3 text-center">
                  <MetricBadge value={model.f1Score} />
                </td>
                <td className="px-4 py-3 text-center">
                  <MetricBadge value={model.accuracy} />
                </td>
                <td className="px-4 py-3 text-center">
                  <span className="text-[10px] font-bold text-neon-green bg-neon-green/20 px-2 py-1 rounded">
                    ONLINE
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Explainability Features */}
      <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-5">
        <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
          <Brain className="w-4 h-4 text-neon-purple" />
          Explainable AI (XAI) Features
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {explainabilityFeatures.map((feature) => (
            <div
              key={feature.name}
              className="bg-cyber-900 rounded-lg p-4 border border-cyber-700/50"
            >
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-4 h-4 text-neon-green flex-shrink-0" />
                <span className="text-sm font-medium text-white">{feature.name}</span>
                {feature.status === "beta" && (
                  <span className="text-[9px] font-bold text-neon-yellow bg-neon-yellow/20 px-1.5 py-0.5 rounded">
                    BETA
                  </span>
                )}
              </div>
              <p className="text-xs text-cyber-300 leading-relaxed pl-6">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MetricBadge({ value }: { value: number }) {
  const color = value >= 95 ? "text-neon-green" : value >= 90 ? "text-neon-blue" : "text-neon-yellow";
  return <span className={`text-sm font-mono font-bold ${color}`}>{value}%</span>;
}
