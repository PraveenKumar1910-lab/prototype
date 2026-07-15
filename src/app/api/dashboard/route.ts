import { NextResponse } from "next/server";
import { db } from "@/db";
import {
  telemetryEvents,
  transactions,
  alerts,
  quantumRiskEvents,
  dashboardMetrics,
} from "@/db/schema";
import { desc, eq, sql, and, gte } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    // Summary counts
    const [telemetryCount] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(telemetryEvents);

    const [transactionCount] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(transactions);

    const [alertCount] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(alerts);

    const [criticalAlertCount] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(alerts)
      .where(eq(alerts.severity, "critical"));

    const [activeAlertCount] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(alerts)
      .where(sql`${alerts.status} IN ('new', 'investigating', 'escalated')`);

    const [flaggedTxCount] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(transactions)
      .where(eq(transactions.isFlagged, true));

    const [quantumVulnCount] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(quantumRiskEvents)
      .where(eq(quantumRiskEvents.isVulnerable, true));

    const [harvestNowCount] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(quantumRiskEvents)
      .where(eq(quantumRiskEvents.harvestNowIndicator, true));

    // Severity distribution
    const severityDist = await db
      .select({
        severity: alerts.severity,
        count: sql<number>`count(*)::int`,
      })
      .from(alerts)
      .groupBy(alerts.severity);

    // Category distribution
    const categoryDist = await db
      .select({
        category: alerts.category,
        count: sql<number>`count(*)::int`,
      })
      .from(alerts)
      .groupBy(alerts.category);

    // Recent metrics for charts
    const metrics = await db
      .select()
      .from(dashboardMetrics)
      .where(gte(dashboardMetrics.timestamp, thirtyDaysAgo))
      .orderBy(desc(dashboardMetrics.timestamp));

    // Average confidence and false positive rate
    const [aiMetrics] = await db
      .select({
        avgConfidence: sql<number>`round(avg(${alerts.confidence})::numeric, 3)`,
        avgFalsePositive: sql<number>`round(avg(${alerts.falsePositiveProbability})::numeric, 3)`,
      })
      .from(alerts);

    // Status distribution
    const statusDist = await db
      .select({
        status: alerts.status,
        count: sql<number>`count(*)::int`,
      })
      .from(alerts)
      .groupBy(alerts.status);

    return NextResponse.json({
      summary: {
        totalTelemetryEvents: telemetryCount.count,
        totalTransactions: transactionCount.count,
        totalAlerts: alertCount.count,
        criticalAlerts: criticalAlertCount.count,
        activeAlerts: activeAlertCount.count,
        flaggedTransactions: flaggedTxCount.count,
        quantumVulnerabilities: quantumVulnCount.count,
        harvestNowDetections: harvestNowCount.count,
        avgConfidence: aiMetrics.avgConfidence,
        avgFalsePositive: aiMetrics.avgFalsePositive,
      },
      severityDistribution: severityDist,
      categoryDistribution: categoryDist,
      statusDistribution: statusDist,
      metrics,
    });
  } catch (error) {
    console.error("Dashboard API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch dashboard data" },
      { status: 500 }
    );
  }
}
