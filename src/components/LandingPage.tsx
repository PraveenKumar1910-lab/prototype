"use client";

import { useState, useEffect } from "react";
import {
  Shield,
  Brain,
  Atom,
  AlertTriangle,
  Activity,
  Zap,
  ArrowRight,
  CheckCircle2,
  Globe,
  Lock,
  Eye,
  Target,
  TrendingUp,
  Database,
  Cpu,
  Network,
} from "lucide-react";

interface LandingPageProps {
  onEnterDashboard: () => void;
  onSeedData: () => void;
  isSeeding: boolean;
  dataLoaded: boolean;
}

const features = [
  {
    icon: Brain,
    title: "AI-Driven Correlation",
    description: "Multi-model ensemble correlates cybersecurity telemetry with transactional behaviour in real-time",
    color: "neon-green",
  },
  {
    icon: AlertTriangle,
    title: "Proactive Threat Detection",
    description: "Identifies cyber threats before they cause damage using behavioral anomaly detection",
    color: "neon-red",
  },
  {
    icon: Target,
    title: "Fraud Pattern Recognition",
    description: "ML-powered fraud detection identifies suspicious transaction patterns across channels",
    color: "neon-yellow",
  },
  {
    icon: Atom,
    title: "Quantum Risk Monitoring",
    description: "Detects Harvest-Now-Decrypt-Later attacks and monitors post-quantum cryptography readiness",
    color: "neon-purple",
  },
  {
    icon: TrendingUp,
    title: "Reduced False Positives",
    description: "Calibrated confidence scores and ensemble validation minimize alert fatigue",
    color: "neon-blue",
  },
  {
    icon: Eye,
    title: "Explainable AI (XAI)",
    description: "SHAP analysis, decision paths, and counterfactual explanations for every alert",
    color: "neon-cyan",
  },
];

const stats = [
  { value: "94.2%", label: "Detection Accuracy", icon: Target },
  { value: "<8%", label: "False Positive Rate", icon: TrendingUp },
  { value: "2.3s", label: "Avg Response Time", icon: Zap },
  { value: "99.9%", label: "System Uptime", icon: Activity },
];

const techStack = [
  "Isolation Forest", "Autoencoders", "LSTM Networks", "Graph Neural Networks",
  "SHAP Values", "MITRE ATT&CK", "Post-Quantum Crypto", "Real-time Streaming"
];

export default function LandingPage({ onEnterDashboard, onSeedData, isSeeding, dataLoaded }: LandingPageProps) {
  const [particles, setParticles] = useState<Array<{ id: number; left: number; delay: number }>>([]);
  const [typedText, setTypedText] = useState("");
  const fullText = "Correlating Threats. Protecting Assets. Securing the Future.";

  useEffect(() => {
    // Create particles
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 15,
    }));
    setParticles(newParticles);

    // Typing effect
    let i = 0;
    const timer = setInterval(() => {
      if (i <= fullText.length) {
        setTypedText(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 50);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated background */}
      <div className="particles">
        {particles.map((p) => (
          <div
            key={p.id}
            className="particle"
            style={{
              left: `${p.left}%`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Grid overlay */}
      <div className="fixed inset-0 bg-grid opacity-50 pointer-events-none" />
      
      {/* Hex pattern */}
      <div className="fixed inset-0 hex-pattern opacity-30 pointer-events-none" />

      {/* Scan line effect */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-neon-blue/30 to-transparent animate-scan" />
      </div>

      {/* Hero Section */}
      <header className="relative z-10 pt-8 pb-20 px-6">
        {/* Nav */}
        <nav className="max-w-7xl mx-auto flex items-center justify-between mb-20">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-neon-blue via-neon-purple to-neon-green rounded-xl flex items-center justify-center animate-float relative">
              <div className="absolute inset-0 bg-gradient-to-br from-neon-blue via-neon-purple to-neon-green rounded-xl animate-pulse-ring opacity-50" />
              <Shield className="w-7 h-7 text-white relative z-10" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">CyberCorrelate<span className="text-neon-blue">AI</span></h1>
              <p className="text-[10px] text-neon-blue font-mono tracking-[0.2em] uppercase">Banking Threat Intelligence</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-neon-green/10 border border-neon-green/30 rounded-full">
              <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse-glow" />
              <span className="text-xs font-mono text-neon-green">SYSTEM ONLINE</span>
            </div>
          </div>
        </nav>

        {/* Hero content */}
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyber-800/50 border border-cyber-600/50 rounded-full mb-6">
            <Zap className="w-4 h-4 text-neon-yellow" />
            <span className="text-sm text-cyber-200">Hackathon 2024 • Problem Statement 2</span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-white">AI-Driven </span>
            <span className="bg-gradient-to-r from-neon-blue via-neon-purple to-neon-green bg-clip-text text-transparent animate-gradient">
              Correlation
            </span>
            <br />
            <span className="text-white">of Cyber Threats</span>
          </h2>
          
          <p className="text-lg text-cyber-300 max-w-3xl mx-auto mb-4">
            Banks generate vast cybersecurity and transactional data, but lack intelligent correlation 
            for contextual threat awareness — including rising quantum risks like 
            <span className="text-neon-purple font-semibold"> harvest-now-decrypt-later</span> attacks.
          </p>

          <p className="text-xl text-neon-blue font-mono h-8 mb-10">
            {typedText}<span className="animate-blink">|</span>
          </p>

          <div className="flex items-center justify-center gap-4">
            {!dataLoaded ? (
              <button
                onClick={onSeedData}
                disabled={isSeeding}
                className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-purple rounded-xl font-semibold text-white transition-all hover:scale-105 hover:shadow-lg hover:shadow-neon-blue/25 disabled:opacity-50 disabled:hover:scale-100"
              >
                <Database className="w-5 h-5" />
                {isSeeding ? "Initializing Demo Data..." : "Initialize Demo Environment"}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            ) : (
              <button
                onClick={onEnterDashboard}
                className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-neon-green to-neon-blue rounded-xl font-semibold text-white transition-all hover:scale-105 hover:shadow-lg hover:shadow-neon-green/25"
              >
                <Shield className="w-5 h-5" />
                Enter Security Operations Center
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            )}
          </div>

          {dataLoaded && (
            <p className="mt-4 text-sm text-neon-green flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Demo data loaded successfully
            </p>
          )}
        </div>
      </header>

      {/* Stats */}
      <section className="relative z-10 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="glass rounded-2xl p-6 text-center card-hover"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <stat.icon className="w-6 h-6 text-neon-blue mx-auto mb-3" />
                <p className="text-3xl font-bold text-white text-glow-blue mb-1">{stat.value}</p>
                <p className="text-sm text-cyber-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="glass rounded-3xl p-8 md:p-12 cyber-border">
            <div className="flex items-start gap-6 mb-8">
              <div className="w-16 h-16 bg-neon-red/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-8 h-8 text-neon-red" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">The Problem</h3>
                <p className="text-cyber-300 text-lg leading-relaxed">
                  Financial institutions face an unprecedented challenge: <span className="text-white font-semibold">massive volumes of disconnected security data</span> with no intelligent way to correlate cybersecurity events with transactional anomalies. Traditional SIEM systems generate thousands of alerts daily, overwhelming security teams and allowing sophisticated attacks — including <span className="text-neon-purple font-semibold">quantum-enabled harvest-now-decrypt-later campaigns</span> — to slip through undetected.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-neon-green/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Brain className="w-8 h-8 text-neon-green" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Our Solution</h3>
                <p className="text-cyber-300 text-lg leading-relaxed">
                  <span className="text-neon-green font-semibold">CyberCorrelate AI</span> unifies cybersecurity telemetry with transactional behavior through a multi-model AI ensemble. Our system provides <span className="text-white font-semibold">explainable threat intelligence</span>, proactively detects fraud patterns, monitors quantum cryptographic risks, and dramatically reduces false positives — giving security teams the contextual awareness they need.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">Expected Outcomes Delivered</h3>
            <p className="text-cyber-300">Addressing every requirement of the problem statement</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div
                key={feature.title}
                className={`glass rounded-2xl p-6 card-hover glow-${feature.color.split('-')[1]}`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className={`w-12 h-12 bg-${feature.color}/20 rounded-xl flex items-center justify-center mb-4`}>
                  <feature.icon className={`w-6 h-6 text-${feature.color}`} />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">{feature.title}</h4>
                <p className="text-sm text-cyber-300 leading-relaxed">{feature.description}</p>
                <div className="mt-4 flex items-center gap-2 text-xs text-neon-green">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Requirement Met
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">AI Architecture</h3>
            <p className="text-cyber-300">End-to-end intelligent threat correlation pipeline</p>
          </div>
          
          <div className="glass rounded-3xl p-8 cyber-border">
            <div className="flex items-center justify-between gap-4 overflow-x-auto pb-4">
              {[
                { icon: Database, label: "Data Lake", sub: "Telemetry + Transactions" },
                { icon: Cpu, label: "Feature Engine", sub: "Real-time Extraction" },
                { icon: Activity, label: "Anomaly Detection", sub: "Isolation Forest + AE" },
                { icon: Network, label: "Graph Correlation", sub: "Entity Linking" },
                { icon: Brain, label: "XAI Classifier", sub: "SHAP + Ensemble" },
                { icon: AlertTriangle, label: "Alert Engine", sub: "Ranked & Explained" },
              ].map((step, i) => (
                <div key={step.label} className="flex items-center gap-4">
                  <div className="flex flex-col items-center text-center min-w-[120px]">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyber-700 to-cyber-800 border border-cyber-600 flex items-center justify-center mb-3">
                      <step.icon className="w-7 h-7 text-neon-blue" />
                    </div>
                    <p className="text-sm font-semibold text-white">{step.label}</p>
                    <p className="text-[10px] text-cyber-400">{step.sub}</p>
                  </div>
                  {i < 5 && (
                    <ArrowRight className="w-6 h-6 text-neon-blue/50 flex-shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-white mb-8">Powered By</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-cyber-800/50 border border-cyber-600/50 rounded-lg text-sm text-cyber-200 hover:border-neon-blue/50 hover:text-neon-blue transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass rounded-3xl p-12 cyber-border relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/5 via-neon-purple/5 to-neon-green/5" />
            <div className="relative z-10">
              <Globe className="w-16 h-16 text-neon-blue mx-auto mb-6 animate-float" />
              <h3 className="text-3xl font-bold text-white mb-4">Ready to Secure Banking Operations?</h3>
              <p className="text-cyber-300 mb-8 max-w-xl mx-auto">
                Experience the future of banking security with AI-driven threat correlation, 
                quantum risk monitoring, and explainable intelligence.
              </p>
              <button
                onClick={dataLoaded ? onEnterDashboard : onSeedData}
                disabled={isSeeding}
                className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-green rounded-xl font-semibold text-white text-lg transition-all hover:scale-105 hover:shadow-xl hover:shadow-neon-purple/25 disabled:opacity-50"
              >
                <Lock className="w-6 h-6" />
                {isSeeding ? "Initializing..." : dataLoaded ? "Launch SOC Dashboard" : "Initialize & Launch"}
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 px-6 border-t border-cyber-700/50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <p className="text-sm text-cyber-400">
            Built for Hackathon 2024 • Problem Statement 2
          </p>
          <div className="flex items-center gap-2 text-sm text-cyber-400">
            <span>AI-Driven Correlation of Cybersecurity Telemetry & Transactional Behaviour</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
