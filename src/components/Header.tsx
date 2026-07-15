"use client";

import { Bell, Search, RefreshCw, Shield, Zap } from "lucide-react";
import { useState, useEffect } from "react";

interface HeaderProps {
  onRefresh: () => void;
  isLoading: boolean;
}

export default function Header({ onRefresh, isLoading }: HeaderProps) {
  const [time, setTime] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-16 bg-cyber-900/80 backdrop-blur-sm border-b border-cyber-700/50 flex items-center justify-between px-6 relative">
      {/* Decorative gradient line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-blue/30 to-transparent" />

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <Shield className="w-6 h-6 text-neon-blue" />
          <div>
            <h2 className="text-lg font-bold text-white">
              Security Operations Center
            </h2>
            <p className="text-[10px] text-cyber-400 font-mono">
              Real-time AI-Driven Threat Monitoring
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 px-3 py-1.5 bg-neon-green/10 border border-neon-green/30 rounded-full">
          <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
          <span className="text-[10px] font-mono text-neon-green font-bold">MONITORING ACTIVE</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-cyber-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search threats, IOCs, accounts..."
            className="bg-cyber-800/50 border border-cyber-600/50 rounded-lg pl-9 pr-4 py-2 text-sm text-cyber-100 placeholder-cyber-400 focus:outline-none focus:border-neon-blue/50 focus:bg-cyber-800 w-80 transition-all"
          />
        </div>

        {/* Timestamp */}
        <div className="text-right">
          <p className="text-xs font-mono text-neon-blue">{time.toLocaleTimeString()}</p>
          <p className="text-[10px] text-cyber-400">{time.toLocaleDateString()}</p>
        </div>

        {/* Notifications */}
        <button className="relative p-2.5 rounded-lg bg-cyber-800/50 hover:bg-cyber-700/50 border border-cyber-600/50 transition-colors">
          <Bell className="w-5 h-5 text-cyber-300" />
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-neon-red text-[10px] font-bold text-white rounded-full flex items-center justify-center animate-pulse">
            5
          </span>
        </button>

        {/* Refresh */}
        <button
          onClick={onRefresh}
          disabled={isLoading}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 hover:from-neon-blue/30 hover:to-neon-purple/30 border border-neon-blue/30 transition-all disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 text-neon-blue ${isLoading ? "animate-spin" : ""}`} />
          <span className="text-sm font-medium text-neon-blue">Refresh</span>
        </button>
      </div>
    </header>
  );
}
