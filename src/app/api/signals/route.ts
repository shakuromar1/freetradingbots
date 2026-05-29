import { NextResponse } from "next/server";
import { getSignals, getActiveSignals, getDashboardStats } from "@/lib/data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const filter = searchParams.get("filter");

  if (filter === "active") {
    return NextResponse.json(getActiveSignals());
  }

  if (filter === "stats") {
    return NextResponse.json(getDashboardStats());
  }

  return NextResponse.json(getSignals());
}
