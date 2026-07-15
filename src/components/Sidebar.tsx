"use client";

import { useState, useEffect } from "react";
import {
  Shield,
  LayoutDashboard,
  AlertTriangle,
  Activity,
  CreditCard,
  Atom,
  Globe,
  Brain,
  GitGraph,
  FileText,
  Zap,
  Home,
  type LucideIcon,
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  criticalAlerts?: number;
}

interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  badge?: string | number;
  badgeColor?: string;
}

const navItems: NavItem[] = [
  { id: "landing", label: "Home", icon: Home },
  { id: "overview", label: "SOC Overview", icon: LayoutDashboard },
  { id: "alerts", label: "Correlated Alerts", icon: AlertTriangle, badge: "LIVE", badgeColor: "red" },
  { id: "correlation", label: "Threat Graph", icon: GitGraph, badge: "NEW", badgeColor: "purple" },
  { id: "telemetry", label: "Telemetry", icon: Activity },
  { id: "transactions", label: "Fraud Monitor", icon: CreditCard },
  { id: "quantum", label: "Quantum Risk", icon: Atom },
  { id: "threat-intel", label: "Threat Intel", icon: Globe },
  { id: "ai-engine", label: "AI Engine", icon: Brain },
  { id: "simulation", label: "Attack Sim", icon: Zap, badge: "DEMO", badgeColor: "yellow" },
  { id: "report", label: "AI Briefing", icon: FileText },
];

export default function Sidebar({ activeTab, onTabChange, criticalAlerts = 0 }: SidebarProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <aside className="w-64 bg-cyber-900/80 backdrop-blur-sm border-r border-cyber-700/50 flex flex-col min-h-screen relative">
      {/* Decorative gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-blue to-transparent" />
      
      {/* Logo */}
      <div className="p-5 border-b border-cyber-700/50">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-gradient-to-br from-neon-blue via-neon-purple to-neon-green rounded-xl flex items-center justify-center relative">
            <div className="absolute inset-0 bg-gradient-to-br from-neon-blue via-neon-purple to-neon-green rounded-xl animate-pulse opacity-50 blur-sm" />
            <Shield className="w-6 h-6 text-white relative z-10" />
          </div>
          <div>
            <h1 className="text-base font-bold text-white tracking-tight">
              CyberCorrelate<span className="text-neon-blue">AI</span>
            </h1>
            <p className="text-[9px] text-neon-blue font-mono tracking-[0.15em] uppercase">
              Banking Threat Platform
            </p>
          </div>
        </div>
      </div>

      {/* Critical Alert Banner */}
      {criticalAlerts > 0 && (
        <div className="mx-3 mt-3 p-3 bg-neon-red/10 border border-neon-red/30 rounded-lg glow-red">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-neon-red animate-pulse" />
            <span className="text-xs font-bold text-neon-red">{criticalAlerts} CRITICAL ALERTS</span>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? "bg-gradient-to-r from-neon-blue/20 to-neon-purple/10 text-neon-blue border border-neon-blue/30"
                  : "text-cyber-200 hover:bg-cyber-800/80 hover:text-white border border-transparent"
              }`}
            >
              <Icon className={`w-4.5 h-4.5 transition-colors ${isActive ? "text-neon-blue" : "group-hover:text-neon-blue"}`} />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                  item.badgeColor === "red" 
                    ? "bg-neon-red/20 text-neon-red animate-pulse-glow" 
                    : item.badgeColor === "purple"
                    ? "bg-neon-purple/20 text-neon-purple"
                    : item.badgeColor === "yellow"
                    ? "bg-neon-yellow/20 text-neon-yellow"
                    : "bg-neon-blue/20 text-neon-blue"
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Status Panel */}
      <div className="p-4 border-t border-cyber-700/50">
        <div className="bg-cyber-800/50 rounded-xl p-4 border border-cyber-700/30">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse-glow" />
              <span className="text-[10px] text-neon-green font-mono font-bold">SYSTEM ACTIVE</span>
            </div>
            <span className="text-[10px] text-cyber-400 font-mono">
              {currentTime.toLocaleTimeString()}
            </span>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-cyber-400">AI Engine</span>
              <span className="text-neon-green font-mono">v2.4.1 ONLINE</span>
            </div>
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-cyber-400">Last Correlation</span>
              <span className="text-neon-blue font-mono">2s ago</span>
            </div>
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-cyber-400">Threat Level</span>
              <span className="text-neon-yellow font-mono">ELEVATED</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
