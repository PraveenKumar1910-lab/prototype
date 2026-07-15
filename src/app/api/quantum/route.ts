import { NextResponse } from "next/server";
import { db } from "@/db";
import { quantumRiskEvents } from "@/db/schema";
import { desc, eq, sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const events = await db
      .select()
      .from(quantumRiskEvents)
      .orderBy(desc(quantumRiskEvents.timestamp));

    // Algorithm vulnerability summary
    const algoSummary = await db
      .select({
        algorithm: quantumRiskEvents.encryptionAlgorithm,
        total: sql<number>`count(*)::int`,
        vulnerable: sql<number>`sum(case when ${quantumRiskEvents.isVulnerable} then 1 else 0 end)::int`,
        harvestRisk: sql<number>`sum(case when ${quantumRiskEvents.harvestNowIndicator} then 1 else 0 end)::int`,
      })
      .from(quantumRiskEvents)
      .groupBy(quantumRiskEvents.encryptionAlgorithm);

    // System exposure
    const systemExposure = await db
      .select({
        system: quantumRiskEvents.affectedSystem,
        count: sql<number>`count(*)::int`,
        vulnerableCount: sql<number>`sum(case when ${quantumRiskEvents.isVulnerable} then 1 else 0 end)::int`,
      })
      .from(quantumRiskEvents)
      .groupBy(quantumRiskEvents.affectedSystem);

    // Data classification risk
    const dataRisk = await db
      .select({
        classification: quantumRiskEvents.dataClassification,
        count: sql<number>`count(*)::int`,
      })
      .from(quantumRiskEvents)
      .where(eq(quantumRiskEvents.isVulnerable, true))
      .groupBy(quantumRiskEvents.dataClassification);

    return NextResponse.json({
      events,
      algorithmSummary: algoSummary,
      systemExposure,
      dataClassificationRisk: dataRisk,
    });
  } catch (error) {
    console.error("Quantum API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch quantum risk data" },
      { status: 500 }
    );
  }
}
