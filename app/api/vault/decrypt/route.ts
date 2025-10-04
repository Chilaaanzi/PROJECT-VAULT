import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { decryptNumber } from "@/lib/paillier";

export async function POST(req: Request) {
  const { userId, vaultId } = await req.json();

  if (!userId || !vaultId) {
    return NextResponse.json(
      { success: false, message: "Missing data" },
      { status: 400 },
    );
  }

  const entry = await prisma.vault.findFirst({
    where: { id: Number(vaultId), ownerId: Number(userId) },
  });

  if (!entry) {
    return NextResponse.json({ success: false, message: "Entry not found" });
  }

  const decrypted = await decryptNumber(entry.encryptedBlob);

  return NextResponse.json({ success: true, value: decrypted });
}
