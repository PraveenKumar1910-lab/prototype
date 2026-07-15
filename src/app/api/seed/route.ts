import { NextResponse } from "next/server";
import { seed } from "@/db/seed";

export const dynamic = "force-dynamic";

export async function POST() {
  try {
    await seed();
    return NextResponse.json({ success: true, message: "Database seeded successfully" });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json(
      { error: "Failed to seed database", details: String(error) },
      { status: 500 }
    );
  }
}
