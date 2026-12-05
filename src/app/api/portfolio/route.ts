import { NextResponse } from "next/server";
import { getPortfolioData } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await getPortfolioData({ includeUnpublished: false });
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Failed to load portfolio data." },
      { status: 500 }
    );
  }
}
