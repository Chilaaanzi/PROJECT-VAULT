// app/api/vault/check/route.ts
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getAuthenticatedUserId } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const userId = getAuthenticatedUserId(req);
  if (!userId) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 },
    );
  }

  const body = await req.json();
  const { vaultId, query } = body;

  try {
    if (vaultId) {
      // Fetch a single entry by vaultId and user
      const entry = await prisma.vault.findFirst({
        where: { id: Number(vaultId), ownerId: userId },
      });

      if (!entry) {
        return NextResponse.json({ success: false, message: "Not found" });
      }

      return NextResponse.json({
        success: true,
        label: entry.label,
      });
    } else if (typeof query === "string" && query.trim()) {
      const search = query.trim();
      const entries = await prisma.vault.findMany({
        where: { ownerId: userId },
        orderBy: { createdAt: "desc" },
      });
      const normalizedSearch = search.toLowerCase();
      const matches = entries.filter((entry) =>
        entry.label.toLowerCase().includes(normalizedSearch),
      );

      return NextResponse.json({
        match: matches.length > 0,
        label: matches[0]?.label,
        matches: matches.map((entry) => entry.label),
      });
    }

    return NextResponse.json({ success: false, message: "Invalid request" });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 },
    );
  }
}
