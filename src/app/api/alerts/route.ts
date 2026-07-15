import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { alerts } from "@/db/schema";
import { desc, eq, sql, and } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const severity = searchParams.get("severity");
    const status = searchParams.get("status");
    const category = searchParams.get("category");
    const limit = parseInt(searchParams.get("limit") || "50");
    const offset = parseInt(searchParams.get("offset") || "0");

    const conditions = [];
    if (severity) conditions.push(eq(alerts.severity, severity as "critical" | "high" | "medium" | "low" | "info"));
    if (status) conditions.push(eq(alerts.status, status as "new" | "investigating" | "resolved" | "false_positive" | "escalated"));
    if (category) conditions.push(eq(alerts.category, category as any));

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const results = await db
      .select()
      .from(alerts)
      .where(whereClause)
      .orderBy(desc(alerts.timestamp))
      .limit(limit)
      .offset(offset);

    const [total] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(alerts)
      .where(whereClause);

    return NextResponse.json({
      alerts: results,
      total: total.count,
      limit,
      offset,
    });
  } catch (error) {
    console.error("Alerts API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch alerts" },
      { status: 500 }
    );
  }
}
