"use client";

import { useState, useEffect, useRef } from "react";
import { GitGraph, ZoomIn, ZoomOut, Maximize2, AlertTriangle, Activity, CreditCard, Filter } from "lucide-react";

interface CorrelationNode {
  id: string;
  type: "telemetry" | "transaction" | "alert" | "account" | "ip";
  label: string;
  severity?: string;
  x: number;
  y: number;
  connections: string[];
}

interface CorrelationGraphProps {
  data: {
    alerts: Array<{
      id: string;
      title: string;
      severity: string;
      category: string;
      correlatedTelemetryIds: string[] | null;
      correlatedTransactionIds: string[] | null;
      affectedAccounts: string[] | null;
    }>;
  } | null;
}

const SEVERITY_COLORS: Record<string, string> = {
  critical: "#ff3366",
  high: "#ff8c00",
  medium: "#ffd700",
  low: "#00d4ff",
  info: "#6b82b8",
};

const NODE_COLORS: Record<string, string> = {
  alert: "#ff3366",
  telemetry: "#00d4ff",
  transaction: "#00ff88",
  account: "#a855f7",
  ip: "#ffd700",
};

export default function CorrelationGraph({ data }: CorrelationGraphProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [nodes, setNodes] = useState<CorrelationNode[]>([]);
  const [selectedNode, setSelectedNode] = useState<CorrelationNode | null>(null);
  const [zoom, setZoom] = useState(1);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    if (!data?.alerts) return;

    // Generate nodes from alert correlations
    const generatedNodes: CorrelationNode[] = [];
    const centerX = 400;
    const centerY = 300;

    // Add alert nodes
    data.alerts.slice(0, 8).forEach((alert, i) => {
      const angle = (i / 8) * Math.PI * 2;
      const radius = 150;
      
      generatedNodes.push({
        id: alert.id,
        type: "alert",
        label: alert.title.slice(0, 30) + "...",
        severity: alert.severity,
        x: centerX + Math.cos(angle) * radius,
        y: centerY + Math.sin(angle) * radius,
        connections: [
          ...(alert.correlatedTelemetryIds as string[] || []).slice(0, 2),
          ...(alert.correlatedTransactionIds as string[] || []).slice(0, 2),
        ],
      });

      // Add telemetry nodes
      (alert.correlatedTelemetryIds as string[] || []).slice(0, 2).forEach((telId, j) => {
        const telAngle = angle + (j - 0.5) * 0.3;
        generatedNodes.push({
          id: telId,
          type: "telemetry",
          label: `Event ${telId.slice(0, 6)}`,
          x: centerX + Math.cos(telAngle) * (radius + 80),
          y: centerY + Math.sin(telAngle) * (radius + 80),
          connections: [alert.id],
        });
      });

      // Add transaction nodes
      (alert.correlatedTransactionIds as string[] || []).slice(0, 2).forEach((txId, j) => {
        const txAngle = angle - (j - 0.5) * 0.3;
        generatedNodes.push({
          id: txId,
          type: "transaction",
          label: `TX ${txId.slice(0, 6)}`,
          x: centerX + Math.cos(txAngle) * (radius + 120),
          y: centerY + Math.sin(txAngle) * (radius + 120),
          connections: [alert.id],
        });
      });

      // Add account nodes
      (alert.affectedAccounts as string[] || []).slice(0, 1).forEach((acc, j) => {
        generatedNodes.push({
          id: acc,
          type: "account",
          label: acc,
          x: centerX + Math.cos(angle) * (radius + 160) + (j * 30),
          y: centerY + Math.sin(angle) * (radius + 160),
          connections: [alert.id],
        });
      });
    });

    setNodes(generatedNodes);
  }, [data]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || nodes.length === 0) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Apply zoom
      ctx.save();
      ctx.scale(zoom, zoom);

      // Draw connections
      nodes.forEach((node) => {
        node.connections.forEach((connId) => {
          const connNode = nodes.find((n) => n.id === connId);
          if (connNode) {
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(connNode.x, connNode.y);
            ctx.strokeStyle = hoveredNode === node.id || hoveredNode === connId 
              ? "rgba(0, 212, 255, 0.8)" 
              : "rgba(0, 212, 255, 0.2)";
            ctx.lineWidth = hoveredNode === node.id || hoveredNode === connId ? 2 : 1;
            ctx.stroke();
          }
        });
      });

      // Draw nodes
      nodes.forEach((node) => {
        if (filter !== "all" && node.type !== filter) {
          ctx.globalAlpha = 0.2;
        } else {
          ctx.globalAlpha = 1;
        }

        const isHovered = hoveredNode === node.id;
        const radius = node.type === "alert" ? 20 : 12;

        // Glow effect
        if (isHovered || node.type === "alert") {
          ctx.beginPath();
          ctx.arc(node.x, node.y, radius + 8, 0, Math.PI * 2);
          const gradient = ctx.createRadialGradient(node.x, node.y, radius, node.x, node.y, radius + 15);
          gradient.addColorStop(0, NODE_COLORS[node.type] + "40");
          gradient.addColorStop(1, "transparent");
          ctx.fillStyle = gradient;
          ctx.fill();
        }

        // Node circle
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = isHovered ? "#ffffff" : NODE_COLORS[node.type];
        ctx.fill();
        ctx.strokeStyle = NODE_COLORS[node.type];
        ctx.lineWidth = 2;
        ctx.stroke();

        // Severity ring for alerts
        if (node.type === "alert" && node.severity) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, radius + 4, 0, Math.PI * 2);
          ctx.strokeStyle = SEVERITY_COLORS[node.severity] || "#ffffff";
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        ctx.globalAlpha = 1;
      });

      ctx.restore();
    };

    draw();

    // Animation loop
    let animationId: number;
    const animate = () => {
      draw();
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => cancelAnimationFrame(animationId);
  }, [nodes, zoom, hoveredNode, filter]);

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) / zoom;
    const y = (e.clientY - rect.top) / zoom;

    const hovered = nodes.find((node) => {
      const distance = Math.sqrt((node.x - x) ** 2 + (node.y - y) ** 2);
      return distance < (node.type === "alert" ? 20 : 12);
    });

    setHoveredNode(hovered?.id || null);
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) / zoom;
    const y = (e.clientY - rect.top) / zoom;

    const clicked = nodes.find((node) => {
      const distance = Math.sqrt((node.x - x) ** 2 + (node.y - y) ** 2);
      return distance < (node.type === "alert" ? 20 : 12);
    });

    setSelectedNode(clicked || null);
  };

  if (!data) {
    return (
      <div className="flex items-center justify-center h-96">
        <GitGraph className="w-16 h-16 text-cyber-500" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-gradient-to-r from-neon-purple/10 via-cyber-800 to-neon-blue/10 rounded-xl border border-neon-purple/30 p-6 glow-purple">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-neon-purple/20 rounded-xl flex items-center justify-center">
            <GitGraph className="w-8 h-8 text-neon-purple" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-bold text-white">Threat Correlation Graph</h2>
            <p className="text-sm text-cyber-300">
              Interactive visualization of AI-correlated threats, transactions, and telemetry events
            </p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between bg-cyber-800 rounded-xl border border-cyber-700/50 p-4">
        <div className="flex items-center gap-3">
          <span className="text-xs text-cyber-300">Filter:</span>
          {[
            { id: "all", label: "All", icon: Maximize2 },
            { id: "alert", label: "Alerts", icon: AlertTriangle },
            { id: "telemetry", label: "Telemetry", icon: Activity },
            { id: "transaction", label: "Transactions", icon: CreditCard },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                filter === f.id
                  ? "bg-neon-blue/20 text-neon-blue border border-neon-blue/30"
                  : "bg-cyber-700/50 text-cyber-300 hover:text-white"
              }`}
            >
              <f.icon className="w-3.5 h-3.5" />
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setZoom((z) => Math.max(0.5, z - 0.1))}
            className="p-2 rounded-lg bg-cyber-700/50 hover:bg-cyber-600/50 text-cyber-300 transition-colors"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs text-cyber-300 w-12 text-center">{(zoom * 100).toFixed(0)}%</span>
          <button
            onClick={() => setZoom((z) => Math.min(2, z + 0.1))}
            className="p-2 rounded-lg bg-cyber-700/50 hover:bg-cyber-600/50 text-cyber-300 transition-colors"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Graph Canvas */}
      <div className="relative bg-cyber-900 rounded-xl border border-cyber-700/50 overflow-hidden" style={{ height: "500px" }}>
        <canvas
          ref={canvasRef}
          width={800}
          height={500}
          className="w-full h-full cursor-crosshair"
          onMouseMove={handleCanvasMouseMove}
          onClick={handleCanvasClick}
        />

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-cyber-800/90 backdrop-blur-sm rounded-lg p-3 border border-cyber-700/50">
          <p className="text-[10px] text-cyber-400 mb-2 font-semibold">LEGEND</p>
          <div className="space-y-1.5">
            {[
              { type: "alert", label: "Correlated Alert" },
              { type: "telemetry", label: "Telemetry Event" },
              { type: "transaction", label: "Transaction" },
              { type: "account", label: "Account" },
            ].map((item) => (
              <div key={item.type} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: NODE_COLORS[item.type] }}
                />
                <span className="text-[10px] text-cyber-300">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Node Info */}
        {selectedNode && (
          <div className="absolute top-4 right-4 bg-cyber-800/95 backdrop-blur-sm rounded-lg p-4 border border-cyber-600/50 max-w-xs">
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: NODE_COLORS[selectedNode.type] }}
              />
              <span className="text-xs font-bold text-white uppercase">{selectedNode.type}</span>
              {selectedNode.severity && (
                <span
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ color: SEVERITY_COLORS[selectedNode.severity] }}
                >
                  {selectedNode.severity.toUpperCase()}
                </span>
              )}
            </div>
            <p className="text-sm text-cyber-200 mb-2">{selectedNode.label}</p>
            <p className="text-[10px] text-cyber-400 font-mono">ID: {selectedNode.id.slice(0, 16)}...</p>
            <p className="text-[10px] text-cyber-400">Connections: {selectedNode.connections.length}</p>
          </div>
        )}
      </div>
    </div>
  );
}
