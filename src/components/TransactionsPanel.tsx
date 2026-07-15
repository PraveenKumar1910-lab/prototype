"use client";

import { CreditCard, AlertTriangle, TrendingUp } from "lucide-react";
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
  Legend,
} from "recharts";

interface Transaction {
  id: string;
  timestamp: string;
  accountId: string;
  userId: string;
  transactionType: string;
  amount: number;
  currency: string;
  merchantCategory: string;
  sourceIp: string | null;
  geoLocation: string | null;
  isInternational: boolean;
  riskScore: number;
  isFlagged: boolean;
  channel: string | null;
}

interface TransactionsData {
  transactions: Transaction[];
  riskDistribution: Array<{ bucket: string; count: number }>;
  channelStats: Array<{
    channel: string;
    count: number;
    avgRisk: number;
    totalAmount: number;
  }>;
}

const RISK_COLORS: Record<string, string> = {
  Critical: "#ff3366",
  High: "#ff8c00",
  Medium: "#ffd700",
  Low: "#00d4ff",
  Minimal: "#00ff88",
};

export default function TransactionsPanel({ data }: { data: TransactionsData | null }) {
  if (!data) {
    return (
      <div className="flex items-center justify-center h-96">
        <CreditCard className="w-16 h-16 text-cyber-500 mx-auto mb-4" />
      </div>
    );
  }

  const flaggedTx = data.transactions.filter((t) => t.isFlagged);
  const totalFlaggedAmount = flaggedTx.reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="space-y-4">
      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-4">
          <p className="text-xs text-cyber-300">Total Transactions</p>
          <p className="text-2xl font-bold text-white mt-1">
            {data.transactions.length}
          </p>
        </div>
        <div className="bg-cyber-800 rounded-xl border border-neon-red/20 p-4 glow-red">
          <p className="text-xs text-cyber-300">Flagged</p>
          <p className="text-2xl font-bold text-neon-red mt-1">
            {flaggedTx.length}
          </p>
        </div>
        <div className="bg-cyber-800 rounded-xl border border-neon-yellow/20 p-4">
          <p className="text-xs text-cyber-300">Flagged Amount</p>
          <p className="text-2xl font-bold text-neon-yellow mt-1">
            ${totalFlaggedAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </p>
        </div>
        <div className="bg-cyber-800 rounded-xl border border-neon-blue/20 p-4">
          <p className="text-xs text-cyber-300">International</p>
          <p className="text-2xl font-bold text-neon-blue mt-1">
            {data.transactions.filter((t) => t.isInternational).length}
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-4">
        {/* Risk Distribution */}
        <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-5">
          <h3 className="text-sm font-semibold text-white mb-3">
            Transaction Risk Distribution
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={data.riskDistribution}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                dataKey="count"
                nameKey="bucket"
              >
                {data.riskDistribution.map((entry) => (
                  <Cell
                    key={entry.bucket}
                    fill={RISK_COLORS[entry.bucket] || "#6b82b8"}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#131b2e",
                  border: "1px solid #243054",
                  borderRadius: "8px",
                  color: "#e2e8f0",
                }}
              />
              <Legend
                formatter={(value: string) => (
                  <span className="text-xs text-cyber-200">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Channel Stats */}
        <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 p-5">
          <h3 className="text-sm font-semibold text-white mb-3">
            Channel Risk Analysis
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={data.channelStats}>
              <CartesianGrid stroke="#1a2540" strokeDasharray="3 3" />
              <XAxis
                dataKey="channel"
                tick={{ fill: "#6b82b8", fontSize: 10 }}
                angle={-20}
                textAnchor="end"
                height={50}
              />
              <YAxis tick={{ fill: "#6b82b8", fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#131b2e",
                  border: "1px solid #243054",
                  borderRadius: "8px",
                  color: "#e2e8f0",
                }}
              />
              <Bar dataKey="count" fill="#00d4ff" radius={[4, 4, 0, 0]} name="Transactions" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Flagged Transactions Table */}
      <div className="bg-cyber-800 rounded-xl border border-cyber-700/50 overflow-hidden">
        <div className="p-4 border-b border-cyber-700/50 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-neon-red" />
          <h3 className="text-sm font-semibold text-white">
            Flagged Transactions - AI Risk Assessment
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-cyber-900 text-cyber-300 text-xs">
                <th className="px-4 py-2 text-left">Timestamp</th>
                <th className="px-4 py-2 text-left">Account</th>
                <th className="px-4 py-2 text-left">Type</th>
                <th className="px-4 py-2 text-right">Amount</th>
                <th className="px-4 py-2 text-left">Currency</th>
                <th className="px-4 py-2 text-left">Channel</th>
                <th className="px-4 py-2 text-left">Location</th>
                <th className="px-4 py-2 text-left">Intl</th>
                <th className="px-4 py-2 text-left">Risk Score</th>
              </tr>
            </thead>
            <tbody>
              {flaggedTx.slice(0, 15).map((tx) => (
                <tr
                  key={tx.id}
                  className="border-b border-cyber-700/30 hover:bg-cyber-700/20 transition-colors"
                >
                  <td className="px-4 py-2 text-[11px] font-mono text-cyber-300">
                    {new Date(tx.timestamp).toLocaleString()}
                  </td>
                  <td className="px-4 py-2 font-mono text-xs text-neon-blue">
                    {tx.accountId}
                  </td>
                  <td className="px-4 py-2 text-xs text-cyber-200 capitalize">
                    {tx.transactionType.replace(/_/g, " ")}
                  </td>
                  <td className="px-4 py-2 text-xs font-mono text-white text-right">
                    {tx.amount.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                  </td>
                  <td className="px-4 py-2 text-xs text-cyber-300">{tx.currency}</td>
                  <td className="px-4 py-2 text-xs text-cyber-300 capitalize">
                    {tx.channel?.replace(/_/g, " ")}
                  </td>
                  <td className="px-4 py-2 text-xs text-cyber-300">{tx.geoLocation}</td>
                  <td className="px-4 py-2">
                    {tx.isInternational && (
                      <span className="text-[9px] font-bold text-neon-orange bg-neon-orange/20 px-1.5 py-0.5 rounded">
                        INTL
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-2">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-cyber-700 rounded-full h-1.5">
                        <div
                          className="h-1.5 rounded-full"
                          style={{
                            width: `${tx.riskScore * 100}%`,
                            backgroundColor:
                              tx.riskScore >= 0.8
                                ? "#ff3366"
                                : tx.riskScore >= 0.6
                                ? "#ff8c00"
                                : "#ffd700",
                          }}
                        />
                      </div>
                      <span className="text-xs font-mono text-cyber-200">
                        {(tx.riskScore * 100).toFixed(0)}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
