"use client";

import { useState, useEffect } from "react";
import {
  Zap,
  Play,
  Pause,
  RotateCcw,
  AlertTriangle,
  Shield,
  CheckCircle2,
  XCircle,
  Clock,
  Activity,
  Brain,
  Target,
  Atom,
} from "lucide-react";

type SimulationPhase = 
  | "idle"
  | "reconnaissance"
  | "initial_access"
  | "credential_stuffing"
  | "lateral_movement"
  | "data_exfiltration"
  | "detected"
  | "mitigated";

interface SimulationEvent {
  timestamp: string;
  phase: SimulationPhase;
  event: string;
  type: "attack" | "detection" | "mitigation";
  severity?: string;
}

const ATTACK_SCENARIO = {
  name: "Harvest-Now-Decrypt-Later (HNDL) Attack",
  description: "Simulates a sophisticated quantum-enabled attack targeting encrypted financial data",
  phases: [
    {
      id: "reconnaissance",
      name: "Reconnaissance",
      duration: 2000,
      events: [
        "Scanning network for RSA-2048 encrypted channels",
        "Identifying high-value transaction endpoints",
        "Mapping certificate authorities and key exchanges",
      ],
    },
    {
      id: "initial_access",
      name: "Initial Access",
      duration: 2500,
      events: [
        "Deploying traffic interception proxy",
        "Establishing covert data collection nodes",
        "Initiating SSL/TLS handshake monitoring",
      ],
    },
    {
      id: "credential_stuffing",
      name: "Credential Harvesting",
      duration: 3000,
      events: [
        "Capturing encrypted authentication tokens",
        "Recording RSA key exchanges for future decryption",
        "Storing encrypted session data to quantum-ready storage",
      ],
    },
    {
      id: "data_exfiltration",
      name: "Data Collection",
      duration: 2500,
      events: [
        "Intercepting SWIFT transaction messages",
        "Capturing encrypted customer PII records",
        "Exfiltrating encrypted database backups",
      ],
    },
  ],
};

export default function AttackSimulation() {
  const [isRunning, setIsRunning] = useState(false);
  const [currentPhase, setCurrentPhase] = useState<SimulationPhase>("idle");
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [eventLog, setEventLog] = useState<SimulationEvent[]>([]);
  const [detectionConfidence, setDetectionConfidence] = useState(0);
  const [threatLevel, setThreatLevel] = useState(0);
  const [aiProcessing, setAiProcessing] = useState(false);

  const addEvent = (event: string, type: "attack" | "detection" | "mitigation", severity?: string) => {
    setEventLog((prev) => [
      {
        timestamp: new Date().toISOString(),
        phase: currentPhase,
        event,
        type,
        severity,
      },
      ...prev,
    ].slice(0, 20));
  };

  const runSimulation = async () => {
    setIsRunning(true);
    setEventLog([]);
    setDetectionConfidence(0);
    setThreatLevel(0);

    for (let i = 0; i < ATTACK_SCENARIO.phases.length; i++) {
      const phase = ATTACK_SCENARIO.phases[i];
      setPhaseIndex(i);
      setCurrentPhase(phase.id as SimulationPhase);

      for (const event of phase.events) {
        await new Promise((r) => setTimeout(r, phase.duration / phase.events.length));
        addEvent(event, "attack");
        setThreatLevel((prev) => Math.min(100, prev + Math.random() * 15));
        
        // AI detection kicks in
        if (i >= 1) {
          setDetectionConfidence((prev) => Math.min(100, prev + Math.random() * 20));
        }
      }
    }

    // AI Detection Phase
    setCurrentPhase("detected");
    setAiProcessing(true);
    
    await new Promise((r) => setTimeout(r, 1500));
    addEvent("🧠 AI Correlation Engine activated", "detection", "high");
    setDetectionConfidence(75);

    await new Promise((r) => setTimeout(r, 1000));
    addEvent("Cross-referencing telemetry with transaction patterns", "detection");
    setDetectionConfidence(85);

    await new Promise((r) => setTimeout(r, 1000));
    addEvent("HNDL attack pattern identified with 92% confidence", "detection", "critical");
    setDetectionConfidence(92);

    await new Promise((r) => setTimeout(r, 800));
    addEvent("Quantum-vulnerable encryption channels flagged", "detection", "critical");

    setAiProcessing(false);

    // Mitigation Phase
    setCurrentPhase("mitigated");
    
    await new Promise((r) => setTimeout(r, 1000));
    addEvent("🛡️ Automated response initiated", "mitigation");

    await new Promise((r) => setTimeout(r, 800));
    addEvent("Blocking suspicious traffic sources", "mitigation");

    await new Promise((r) => setTimeout(r, 800));
    addEvent("Rotating affected encryption keys", "mitigation");

    await new Promise((r) => setTimeout(r, 800));
    addEvent("Initiating PQC migration for vulnerable channels", "mitigation");

    await new Promise((r) => setTimeout(r, 800));
    addEvent("✅ Threat contained and neutralized", "mitigation");

    setThreatLevel(5);
    setIsRunning(false);
  };

  const resetSimulation = () => {
    setIsRunning(false);
    setCurrentPhase("idle");
    setPhaseIndex(0);
    setEventLog([]);
    setDetectionConfidence(0);
    setThreatLevel(0);
    setAiProcessing(false);
  };

  const getPhaseColor = (phase: SimulationPhase) => {
    switch (phase) {
      case "detected":
        return "text-neon-yellow";
      case "mitigated":
        return "text-neon-green";
      default:
        return "text-neon-red";
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-gradient-to-r from-neon-yellow/10 via-cyber-800 to-neon-red/10 rounded-xl border border-neon-yellow/30 p-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-neon-yellow/20 rounded-xl flex items-center justify-center relative">
            {isRunning && (
              <div className="absolute inset-0 bg-neon-yellow/20 rounded-xl animate-ping" />
            )}
            <Zap className="w-8 h-8 text-neon-yellow relative z-10" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-bold text-white">Attack Simulation Lab</h2>
            <p className="text-sm text-cyber-300">
              Demonstrate AI-driven threat detection with live attack scenarios
            </p>
          </div>
          <div className="flex items-center gap-3">
            {!isRunning && currentPhase === "idle" && (
              <button
                onClick={runSimulation}
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-neon-red to-neon-orange rounded-lg font-semibold text-white hover:scale-105 transition-transform"
              >
                <Play className="w-4 h-4" />
                Run Attack Simulation
              </button>
            )}
            {(isRunning || currentPhase !== "idle") && (
              <button
                onClick={resetSimulation}
                className="flex items-center gap-2 px-4 py-2 bg-cyber-700 rounded-lg text-cyber-200 hover:bg-cyber-600 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Scenario Info */}
      <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-5">
        <div className="flex items-center gap-3 mb-3">
          <Atom className="w-5 h-5 text-neon-purple" />
          <h3 className="font-semibold text-white">{ATTACK_SCENARIO.name}</h3>
        </div>
        <p className="text-sm text-cyber-300">{ATTACK_SCENARIO.description}</p>
      </div>

      {/* Progress & Metrics */}
      <div className="grid grid-cols-4 gap-4">
        {/* Attack Progress */}
        <div className="col-span-2 bg-cyber-800 rounded-xl border border-cyber-700/50 p-5">
          <h4 className="text-sm font-semibold text-white mb-4">Attack Progress</h4>
          <div className="flex items-center gap-2 mb-4">
            {ATTACK_SCENARIO.phases.map((phase, i) => (
              <div key={phase.id} className="flex-1 flex items-center gap-2">
                <div
                  className={`flex-1 h-2 rounded-full transition-colors ${
                    i < phaseIndex
                      ? "bg-neon-red"
                      : i === phaseIndex && isRunning
                      ? "bg-neon-orange animate-pulse"
                      : "bg-cyber-700"
                  }`}
                />
                {i < ATTACK_SCENARIO.phases.length - 1 && (
                  <div className="w-2" />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[10px] text-cyber-400">
            {ATTACK_SCENARIO.phases.map((phase) => (
              <span key={phase.id}>{phase.name}</span>
            ))}
          </div>
        </div>

        {/* Threat Level */}
        <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-5 relative overflow-hidden">
          {threatLevel > 50 && (
            <div className="absolute inset-0 bg-neon-red/5 animate-pulse" />
          )}
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-4 h-4 text-neon-red" />
              <span className="text-xs text-cyber-300">Threat Level</span>
            </div>
            <p className={`text-3xl font-bold ${threatLevel > 70 ? "text-neon-red text-glow-red" : threatLevel > 30 ? "text-neon-orange" : "text-neon-green"}`}>
              {threatLevel.toFixed(0)}%
            </p>
            <div className="w-full bg-cyber-700 rounded-full h-2 mt-2">
              <div
                className={`h-2 rounded-full transition-all ${
                  threatLevel > 70 ? "bg-neon-red" : threatLevel > 30 ? "bg-neon-orange" : "bg-neon-green"
                }`}
                style={{ width: `${threatLevel}%` }}
              />
            </div>
          </div>
        </div>

        {/* AI Detection */}
        <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-5 relative overflow-hidden">
          {aiProcessing && (
            <div className="absolute inset-0 bg-neon-green/5 animate-pulse" />
          )}
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Brain className={`w-4 h-4 ${aiProcessing ? "text-neon-green animate-pulse" : "text-neon-blue"}`} />
              <span className="text-xs text-cyber-300">AI Detection</span>
            </div>
            <p className={`text-3xl font-bold ${detectionConfidence > 80 ? "text-neon-green text-glow-green" : "text-neon-blue"}`}>
              {detectionConfidence.toFixed(0)}%
            </p>
            <div className="w-full bg-cyber-700 rounded-full h-2 mt-2">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-neon-blue to-neon-green transition-all"
                style={{ width: `${detectionConfidence}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Status & Event Log */}
      <div className="grid grid-cols-3 gap-4">
        {/* Current Status */}
        <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-5">
          <h4 className="text-sm font-semibold text-white mb-4">Current Status</h4>
          <div className={`flex items-center gap-3 p-4 rounded-lg ${
            currentPhase === "idle" 
              ? "bg-cyber-700/50" 
              : currentPhase === "detected"
              ? "bg-neon-yellow/10 border border-neon-yellow/30"
              : currentPhase === "mitigated"
              ? "bg-neon-green/10 border border-neon-green/30"
              : "bg-neon-red/10 border border-neon-red/30"
          }`}>
            {currentPhase === "idle" ? (
              <Shield className="w-6 h-6 text-cyber-400" />
            ) : currentPhase === "detected" ? (
              <AlertTriangle className="w-6 h-6 text-neon-yellow animate-pulse" />
            ) : currentPhase === "mitigated" ? (
              <CheckCircle2 className="w-6 h-6 text-neon-green" />
            ) : (
              <XCircle className="w-6 h-6 text-neon-red animate-pulse" />
            )}
            <div>
              <p className={`font-semibold capitalize ${getPhaseColor(currentPhase)}`}>
                {currentPhase === "idle" ? "Standing By" : currentPhase.replace(/_/g, " ")}
              </p>
              <p className="text-xs text-cyber-400">
                {currentPhase === "idle"
                  ? "Ready to simulate attack"
                  : currentPhase === "detected"
                  ? "AI analyzing threat patterns"
                  : currentPhase === "mitigated"
                  ? "Threat successfully neutralized"
                  : "Attack in progress"}
              </p>
            </div>
          </div>

          {currentPhase === "mitigated" && (
            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-sm text-neon-green">
                <CheckCircle2 className="w-4 h-4" />
                Attack detected and blocked
              </div>
              <div className="flex items-center gap-2 text-sm text-neon-green">
                <CheckCircle2 className="w-4 h-4" />
                HNDL pattern identified
              </div>
              <div className="flex items-center gap-2 text-sm text-neon-green">
                <CheckCircle2 className="w-4 h-4" />
                PQC migration initiated
              </div>
            </div>
          )}
        </div>

        {/* Event Log */}
        <div className="col-span-2 bg-cyber-800 rounded-xl border border-cyber-700/50 p-5">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-4 h-4 text-neon-blue" />
            <h4 className="text-sm font-semibold text-white">Live Event Feed</h4>
            {isRunning && (
              <span className="ml-auto text-[10px] text-neon-green font-mono animate-pulse">● LIVE</span>
            )}
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {eventLog.length === 0 ? (
              <p className="text-sm text-cyber-400 text-center py-8">
                Run simulation to see events
              </p>
            ) : (
              eventLog.map((event, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-3 p-2 rounded-lg animate-count ${
                    event.type === "attack"
                      ? "bg-neon-red/5"
                      : event.type === "detection"
                      ? "bg-neon-yellow/5"
                      : "bg-neon-green/5"
                  }`}
                >
                  <Clock className="w-3 h-3 text-cyber-400 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs ${
                      event.type === "attack"
                        ? "text-neon-red"
                        : event.type === "detection"
                        ? "text-neon-yellow"
                        : "text-neon-green"
                    }`}>
                      {event.event}
                    </p>
                    <p className="text-[10px] text-cyber-400 font-mono">
                      {new Date(event.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                  {event.severity && (
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                      event.severity === "critical" ? "bg-neon-red/20 text-neon-red" : "bg-neon-orange/20 text-neon-orange"
                    }`}>
                      {event.severity.toUpperCase()}
                    </span>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
