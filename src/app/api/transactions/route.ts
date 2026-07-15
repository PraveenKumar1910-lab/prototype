import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { transactions } from "@/db/schema";
import { desc, eq, sql, and } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const flaggedOnly = searchParams.get("flagged") === "true";
    const limit = parseInt(searchParams.get("limit") || "50");

    const conditions = [];
    if (flaggedOnly) conditions.push(eq(transactions.isFlagged, true));

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const results = await db
      .select()
      .from(transactions)
      .where(whereClause)
      .orderBy(desc(transactions.timestamp))
      .limit(limit);

    // Risk distribution
    const riskBuckets = await db
      .select({
        bucket: sql<string>`case 
          when ${transactions.riskScore} >= 0.8 then 'Critical'
          when ${transactions.riskScore} >= 0.6 then 'High'
          when ${transactions.riskScore} >= 0.4 then 'Medium'
          when ${transactions.riskScore} >= 0.2 then 'Low'
          else 'Minimal'
        end`,
        count: sql<number>`count(*)::int`,
      })
      .from(transactions)
      .groupBy(sql`case 
          when ${transactions.riskScore} >= 0.8 then 'Critical'
          when ${transactions.riskScore} >= 0.6 then 'High'
          when ${transactions.riskScore} >= 0.4 then 'Medium'
          when ${transactions.riskScore} >= 0.2 then 'Low'
          else 'Minimal'
        end`);

    // Channel stats
    const channelStats = await db
      .select({
        channel: transactions.channel,
        count: sql<number>`count(*)::int`,
        avgRisk: sql<number>`round(avg(${transactions.riskScore})::numeric, 3)`,
        totalAmount: sql<number>`round(sum(${transactions.amount})::numeric, 2)`,
      })
      .from(transactions)
      .groupBy(transactions.channel);

    return NextResponse.json({
      transactions: results,
      riskDistribution: riskBuckets,
      channelStats,
    });
  } catch (error) {
    console.error("Transactions API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch transactions" },
      { status: 500 }
    );
  }
}
