import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getAuthenticatedUserId } from "@/lib/auth";

export async function GET(req: Request) {
  const userId = getAuthenticatedUserId(req);
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const entries = await prisma.vault.findMany({
    where: { ownerId: userId },
    orderBy: { createdAt: "desc" },
  });

  const result = entries.map((e) => ({
    id: e.id,
    label: e.label,
  }));

  return NextResponse.json(result);
}
