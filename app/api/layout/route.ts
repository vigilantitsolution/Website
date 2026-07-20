import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

// GET /api/layout — Returns the current layout.json dynamically (not cached)
// This ensures any edits saved from the Web Builder are immediately reflected
// without requiring a Next.js server restart.
export async function GET() {
  try {
    const filePath = path.join(process.cwd(), "lib", "layout.json");
    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ error: "layout.json not found" }, { status: 404 });
    }
    const raw = fs.readFileSync(filePath, "utf-8");
    const layout = JSON.parse(raw);
    return NextResponse.json(layout, {
      headers: {
        // No caching — always serve fresh data
        "Cache-Control": "no-store, no-cache, must-revalidate",
      },
    });
  } catch (error: any) {
    console.error("Failed to read layout.json:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
