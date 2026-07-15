import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { telemetryEvents } from "@/db/schema";
import { desc, eq, sql, and } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const severity = searchParams.get("severity");
    const category = searchParams.get("category");
    const quantumOnly = searchParams.get("quantum") === "true";
    const limit = parseInt(searchParams.get("limit") || "50");

    const conditions = [];
    if (severity) conditions.push(eq(telemetryEvents.severity, severity as any));
    if (category) conditions.push(eq(telemetryEvents.category, category as any));
    if (quantumOnly) conditions.push(eq(telemetryEvents.quantumVulnerable, true));

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const results = await db
      .select()
      .from(telemetryEvents)
      .where(whereClause)
      .orderBy(desc(telemetryEvents.timestamp))
      .limit(limit);

    // Aggregate stats
    const categoryStats = await db
      .select({
        category: telemetryEvents.category,
        count: sql<number>`count(*)::int`,
        avgConfidence: sql<number>`round(avg(${telemetryEvents.confidence})::numeric, 3)`,
      })
      .from(telemetryEvents)
      .groupBy(telemetryEvents.category);

    const geoStats = await db
      .select({
        location: telemetryEvents.geoLocation,
        count: sql<number>`count(*)::int`,
      })
      .from(telemetryEvents)
      .groupBy(telemetryEvents.geoLocation)
      .orderBy(desc(sql`count(*)`))
      .limit(10);

    return NextResponse.json({
      events: results,
      categoryStats,
      geoStats,
    });
  } catch (error) {
    console.error("Telemetry API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch telemetry data" },
      { status: 500 }
    );
  }
}
