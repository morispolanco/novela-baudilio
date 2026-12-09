import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export function GET() {
  try {
    const svgPath = path.join(process.cwd(), "src", "app", "icon.svg");
    const svg = fs.readFileSync(svgPath, "utf-8");
    return new NextResponse(svg, {
      status: 200,
      headers: {
        "Content-Type": "image/svg+xml",
        "Cache-Control": "public, max-age=86400",
      },
    });
  } catch {
    return new NextResponse(null, { status: 204 });
  }
}
