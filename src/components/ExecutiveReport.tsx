"use client";

import { useState } from "react";
import {
  FileText,
  Download,
  Shield,
  AlertTriangle,
  TrendingUp,
  Brain,
  Atom,
  CheckCircle2,
  Clock,
  Target,
  Activity,
} from "lucide-react";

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
}

interface Alert {
  id: string;
  title: string;
  description: string;
  severity: string;
  category: string;
  aiExplanation: string;
  recommendedActions: string[] | null;
}

interface ExecutiveReportProps {
  dashboardData: DashboardData | null;
  alertsData: { alerts: Alert[] } | null;
}

export default function ExecutiveReport({ dashboardData, alertsData }: ExecutiveReportProps) {
  const [reportDate] = useState(new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }));

  if (!dashboardData || !alertsData) {
    return (
      <div className="flex items-center justify-center h-96">
        <FileText className="w-16 h-16 text-cyber-500" />
      </div>
    );
  }

  const { summary } = dashboardData;
  const criticalAlerts = alertsData.alerts.filter((a) => a.severity === "critical").slice(0, 3);
  const topCategories = dashboardData.categoryDistribution.slice(0, 5);

  const overallRiskScore = Math.min(100, 
    (summary.criticalAlerts * 15) + 
    (summary.activeAlerts * 3) + 
    (summary.quantumVulnerabilities * 5) -
    ((1 - (summary.avgFalsePositive || 0)) * 20)
  );

  const riskLevel = overallRiskScore > 70 ? "HIGH" : overallRiskScore > 40 ? "ELEVATED" : "MODERATE";
  const riskColor = overallRiskScore > 70 ? "neon-red" : overallRiskScore > 40 ? "neon-yellow" : "neon-green";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyber-800 via-cyber-800 to-cyber-800 rounded-xl border border-cyber-700/50 p-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-green" />
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-8 h-8 text-neon-blue" />
              <h1 className="text-2xl font-bold text-white">Executive AI Briefing</h1>
            </div>
            <p className="text-cyber-300">CyberCorrelate AI • Threat Intelligence Summary</p>
            <p className="text-sm text-cyber-400 mt-2 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Generated: {reportDate}
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-neon-blue/20 border border-neon-blue/30 rounded-lg text-neon-blue hover:bg-neon-blue/30 transition-colors">
            <Download className="w-4 h-4" />
            Export PDF
          </button>
        </div>
      </div>

      {/* Risk Overview */}
      <div className="grid grid-cols-4 gap-4">
        <div className={`col-span-1 bg-cyber-800 rounded-xl border border-${riskColor}/30 p-6 glow-${riskColor.split('-')[1]}`}>
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-5 h-5 text-${riskColor}" />
            <span className="text-sm text-cyber-300">Overall Risk</span>
          </div>
          <p className={`text-4xl font-bold text-${riskColor} text-glow-${riskColor.split('-')[1]}`}>
            {riskLevel}
          </p>
          <p className="text-sm text-cyber-400 mt-2">Score: {overallRiskScore.toFixed(0)}/100</p>
        </div>

        <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-6">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-neon-red" />
            <span className="text-sm text-cyber-300">Critical Alerts</span>
          </div>
          <p className="text-4xl font-bold text-neon-red">{summary.criticalAlerts}</p>
          <p className="text-sm text-cyber-400 mt-2">of {summary.totalAlerts} total</p>
        </div>

        <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-6">
          <div className="flex items-center gap-2 mb-3">
            <Brain className="w-5 h-5 text-neon-green" />
            <span className="text-sm text-cyber-300">AI Confidence</span>
          </div>
          <p className="text-4xl font-bold text-neon-green">
            {((summary.avgConfidence || 0) * 100).toFixed(0)}%
          </p>
          <p className="text-sm text-cyber-400 mt-2">
            FP Rate: {((summary.avgFalsePositive || 0) * 100).toFixed(1)}%
          </p>
        </div>

        <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-6">
          <div className="flex items-center gap-2 mb-3">
            <Atom className="w-5 h-5 text-neon-purple" />
            <span className="text-sm text-cyber-300">Quantum Risk</span>
          </div>
          <p className="text-4xl font-bold text-neon-purple">{summary.quantumVulnerabilities}</p>
          <p className="text-sm text-cyber-400 mt-2">
            {summary.harvestNowDetections} HNDL detections
          </p>
        </div>
      </div>

      {/* Key Insights */}
      <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-6">
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Brain className="w-5 h-5 text-neon-green" />
          AI-Generated Key Insights
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-cyber-900 rounded-lg p-4 border border-cyber-700/30">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-neon-red" />
              <span className="text-sm font-semibold text-white">Threat Landscape</span>
            </div>
            <p className="text-sm text-cyber-300 leading-relaxed">
              {summary.criticalAlerts > 10 
                ? "Elevated threat activity detected across multiple attack vectors. The AI correlation engine identified a significant increase in sophisticated attack patterns, particularly targeting high-value transaction channels."
                : summary.criticalAlerts > 5
                ? "Moderate threat activity with focused attacks on specific infrastructure components. Credential-based attacks and quantum-vulnerable encryption channels require immediate attention."
                : "Threat landscape remains stable with isolated incidents. AI monitoring continues to provide early warning for emerging threats."}
            </p>
          </div>

          <div className="bg-cyber-900 rounded-lg p-4 border border-cyber-700/30">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-neon-purple" />
              <span className="text-sm font-semibold text-white">Quantum Readiness</span>
            </div>
            <p className="text-sm text-cyber-300 leading-relaxed">
              {summary.quantumVulnerabilities > 15
                ? "Critical: Multiple systems using quantum-vulnerable encryption. Immediate PQC migration recommended for RSA-2048 and ECDH channels. HNDL attack patterns suggest active data harvesting for future quantum decryption."
                : summary.quantumVulnerabilities > 5
                ? "Several systems identified with quantum-vulnerable cryptography. Migration to CRYSTALS-Kyber and CRYSTALS-Dilithium should be prioritized for customer-facing channels."
                : "Quantum risk profile within acceptable thresholds. Continue monitoring and planned migration to post-quantum standards."}
            </p>
          </div>

          <div className="bg-cyber-900 rounded-lg p-4 border border-cyber-700/30">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-neon-yellow" />
              <span className="text-sm font-semibold text-white">Fraud Patterns</span>
            </div>
            <p className="text-sm text-cyber-300 leading-relaxed">
              AI behavioral analysis flagged {summary.flaggedTransactions} transactions for review across {summary.totalTransactions} total. 
              Primary fraud vectors include credential stuffing attempts, unusual geographic transaction patterns, 
              and high-value international transfers to high-risk jurisdictions.
            </p>
          </div>

          <div className="bg-cyber-900 rounded-lg p-4 border border-cyber-700/30">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-neon-green" />
              <span className="text-sm font-semibold text-white">AI Performance</span>
            </div>
            <p className="text-sm text-cyber-300 leading-relaxed">
              The correlation engine maintained {((summary.avgConfidence || 0) * 100).toFixed(1)}% average confidence with a 
              {((summary.avgFalsePositive || 0) * 100).toFixed(1)}% false positive rate. Ensemble model validation and SHAP-based 
              explainability ensure transparent, actionable threat intelligence for SOC analysts.
            </p>
          </div>
        </div>
      </div>

      {/* Critical Alerts Summary */}
      <div className="bg-cyber-800 rounded-xl border border-neon-red/30 p-6 glow-red">
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-neon-red" />
          Priority Alerts Requiring Attention
        </h2>
        <div className="space-y-4">
          {criticalAlerts.map((alert, i) => (
            <div key={alert.id} className="bg-cyber-900 rounded-lg p-4 border border-cyber-700/30">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-neon-red/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-bold text-neon-red">{i + 1}</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-white mb-1">{alert.title}</h3>
                  <p className="text-sm text-cyber-300 mb-3">{alert.description}</p>
                  <div className="bg-cyber-800 rounded-lg p-3 mb-3">
                    <p className="text-xs text-neon-green mb-1 font-semibold flex items-center gap-1">
                      <Brain className="w-3 h-3" /> AI Analysis:
                    </p>
                    <p className="text-xs text-cyber-300 leading-relaxed">
                      {alert.aiExplanation.slice(0, 200)}...
                    </p>
                  </div>
                  {alert.recommendedActions && (
                    <div>
                      <p className="text-xs text-cyber-400 mb-1">Recommended Actions:</p>
                      <div className="flex flex-wrap gap-2">
                        {(alert.recommendedActions as string[]).slice(0, 3).map((action, j) => (
                          <span key={j} className="text-xs bg-cyber-700 text-cyber-200 px-2 py-1 rounded">
                            {action}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Threat Category Breakdown */}
      <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-6">
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-neon-blue" />
          Threat Category Breakdown
        </h2>
        <div className="space-y-3">
          {topCategories.map((cat, i) => {
            const percentage = (cat.count / summary.totalAlerts) * 100;
            const colors = ["neon-red", "neon-orange", "neon-yellow", "neon-blue", "neon-purple"];
            return (
              <div key={cat.category} className="flex items-center gap-4">
                <span className="text-sm text-cyber-200 w-40 capitalize">
                  {cat.category.replace(/_/g, " ")}
                </span>
                <div className="flex-1 bg-cyber-700 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-full bg-${colors[i]} transition-all duration-500`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-sm font-mono text-cyber-300 w-16 text-right">
                  {cat.count} ({percentage.toFixed(0)}%)
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-gradient-to-r from-neon-green/5 via-cyber-800 to-neon-blue/5 rounded-xl border border-neon-green/30 p-6">
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-neon-green" />
          AI-Recommended Actions
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {[
            "Escalate critical alerts to Tier 2 SOC analysts immediately",
            "Initiate PQC migration for identified quantum-vulnerable channels",
            "Review and reset credentials for affected accounts",
            "Update threat intelligence feeds with newly identified IOCs",
            "Conduct tabletop exercise for HNDL attack scenario",
            "Brief executive leadership on elevated quantum risk posture",
          ].map((action, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-6 h-6 bg-neon-green/20 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-bold text-neon-green">{i + 1}</span>
              </div>
              <p className="text-sm text-cyber-200">{action}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
