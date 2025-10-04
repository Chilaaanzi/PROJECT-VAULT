import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { decryptNumber } from "@/lib/paillier";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = Number(searchParams.get("userId"));

  if (!userId) return NextResponse.json([], { status: 400 });

  const entries = await prisma.vault.findMany({
    where: { ownerId: userId },
    orderBy: { createdAt: "desc" },
  });

  // decrypt each entry safely
  const result = await Promise.all(
    entries.map(async (e) => ({
      id: e.id,
      label: e.label,
      value: await decryptNumber(e.encryptedBlob), // null if fails
    })),
  );

  return NextResponse.json(result);
}
