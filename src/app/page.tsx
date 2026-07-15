"use client";

import { useState, useEffect, useCallback } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import LandingPage from "@/components/LandingPage";
import OverviewDashboard from "@/components/OverviewDashboard";
import AlertsPanel from "@/components/AlertsPanel";
import TelemetryPanel from "@/components/TelemetryPanel";
import TransactionsPanel from "@/components/TransactionsPanel";
import QuantumPanel from "@/components/QuantumPanel";
import ThreatIntelPanel from "@/components/ThreatIntelPanel";
import AIEnginePanel from "@/components/AIEnginePanel";
import CorrelationGraph from "@/components/CorrelationGraph";
import AttackSimulation from "@/components/AttackSimulation";
import ExecutiveReport from "@/components/ExecutiveReport";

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

interface AlertsData {
  alerts: Array<{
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
    correlatedTelemetryIds: string[] | null;
    correlatedTransactionIds: string[] | null;
  }>;
  total: number;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState("landing");
  const [isSeeding, setIsSeeding] = useState(false);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [alertsData, setAlertsData] = useState<AlertsData | null>(null);
  const [telemetryData, setTelemetryData] = useState(null);
  const [transactionsData, setTransactionsData] = useState(null);
  const [quantumData, setQuantumData] = useState(null);
  const [threatIntelData, setThreatIntelData] = useState(null);

  const fetchAllData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [dashboard, alerts, telemetry, transactions, quantum, threatIntel] =
        await Promise.all([
          fetch("/api/dashboard").then((r) => r.json()),
          fetch("/api/alerts").then((r) => r.json()),
          fetch("/api/telemetry").then((r) => r.json()),
          fetch("/api/transactions").then((r) => r.json()),
          fetch("/api/quantum").then((r) => r.json()),
          fetch("/api/threat-intel").then((r) => r.json()),
        ]);

      setDashboardData(dashboard);
      setAlertsData(alerts);
      setTelemetryData(telemetry);
      setTransactionsData(transactions);
      setQuantumData(quantum);
      setThreatIntelData(threatIntel);

      if (dashboard.summary && dashboard.summary.totalAlerts > 0) {
        setDataLoaded(true);
      }
    } catch (error) {
      console.error("Failed to fetch data:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  const handleSeedData = async () => {
    setIsSeeding(true);
    try {
      const res = await fetch("/api/seed", { method: "POST" });
      if (res.ok) {
        setDataLoaded(true);
        await fetchAllData();
        setActiveTab("overview");
      }
    } catch (error) {
      console.error("Failed to seed data:", error);
    } finally {
      setIsSeeding(false);
    }
  };

  const handleEnterDashboard = () => {
    setActiveTab("overview");
  };

  // Show landing page
  if (activeTab === "landing") {
    return (
      <LandingPage
        onEnterDashboard={handleEnterDashboard}
        onSeedData={handleSeedData}
        isSeeding={isSeeding}
        dataLoaded={dataLoaded}
      />
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewDashboard data={dashboardData} />;
      case "alerts":
        return <AlertsPanel data={alertsData} />;
      case "correlation":
        return <CorrelationGraph data={alertsData} />;
      case "telemetry":
        return <TelemetryPanel data={telemetryData} />;
      case "transactions":
        return <TransactionsPanel data={transactionsData} />;
      case "quantum":
        return <QuantumPanel data={quantumData} />;
      case "threat-intel":
        return <ThreatIntelPanel data={threatIntelData} />;
      case "ai-engine":
        return <AIEnginePanel data={dashboardData} />;
      case "simulation":
        return <AttackSimulation />;
      case "report":
        return <ExecutiveReport dashboardData={dashboardData} alertsData={alertsData} />;
      default:
        return <OverviewDashboard data={dashboardData} />;
    }
  };

  const tabTitles: Record<string, string> = {
    overview: "Security Operations Overview",
    alerts: "AI-Correlated Alerts",
    correlation: "Threat Correlation Graph",
    telemetry: "Cybersecurity Telemetry",
    transactions: "Transaction Fraud Monitor",
    quantum: "Quantum Risk Monitoring",
    "threat-intel": "Threat Intelligence",
    "ai-engine": "AI Correlation Engine",
    simulation: "Attack Simulation Lab",
    report: "Executive AI Briefing",
  };

  const tabSubtitles: Record<string, string> = {
    overview: "Real-time threat monitoring and KPI dashboard",
    alerts: "ML-correlated alerts with explainable AI analysis",
    correlation: "Visual graph of correlated threats and transactions",
    telemetry: "Network events, protocols, and encryption analysis",
    transactions: "AI-powered fraud detection and risk scoring",
    quantum: "Post-quantum cryptography readiness assessment",
    "threat-intel": "Aggregated IOCs and threat actor intelligence",
    "ai-engine": "Multi-model ensemble and XAI capabilities",
    simulation: "Live attack demonstration with AI detection",
    report: "AI-generated executive threat summary",
  };

  return (
    <div className="flex min-h-screen bg-grid">
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        criticalAlerts={dashboardData?.summary?.criticalAlerts || 0}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <Header onRefresh={fetchAllData} isLoading={isLoading} />
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="mb-6">
            <h1 className="text-xl font-bold text-white">{tabTitles[activeTab]}</h1>
            <p className="text-sm text-cyber-300 mt-1">{tabSubtitles[activeTab]}</p>
          </div>
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
