import { NextResponse } from "next/server";
import { db } from "@/db";
import { threatIntelligence } from "@/db/schema";
import { desc, sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const indicators = await db
      .select()
      .from(threatIntelligence)
      .orderBy(desc(threatIntelligence.timestamp));

    // Source distribution
    const sourceDist = await db
      .select({
        source: threatIntelligence.source,
        count: sql<number>`count(*)::int`,
      })
      .from(threatIntelligence)
      .groupBy(threatIntelligence.source);

    // Threat actor activity
    const actorActivity = await db
      .select({
        actor: threatIntelligence.threatActor,
        count: sql<number>`count(*)::int`,
        avgConfidence: sql<number>`round(avg(${threatIntelligence.confidence})::numeric, 3)`,
      })
      .from(threatIntelligence)
      .where(sql`${threatIntelligence.threatActor} IS NOT NULL`)
      .groupBy(threatIntelligence.threatActor);

    return NextResponse.json({
      indicators,
      sourceDistribution: sourceDist,
      threatActorActivity: actorActivity,
    });
  } catch (error) {
    console.error("Threat Intel API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch threat intelligence" },
      { status: 500 }
    );
  }
}
