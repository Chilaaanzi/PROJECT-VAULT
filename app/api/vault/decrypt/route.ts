import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { decryptNumber } from "@/lib/paillier";
import { getAuthenticatedUserId } from "@/lib/auth";
import { verifyPassword } from "@/lib/crypto";

export async function POST(req: Request) {
  const userId = getAuthenticatedUserId(req);
  if (!userId) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const { vaultId, password } = await req.json();
  if (!vaultId || typeof password !== "string") {
    return NextResponse.json(
      { success: false, message: "Missing data" },
      { status: 400 },
    );
  }

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return NextResponse.json(
      { success: false, message: "Incorrect password" },
      { status: 401 },
    );
  }

  const entry = await prisma.vault.findFirst({
    where: { id: Number(vaultId), ownerId: userId },
  });

  if (!entry) {
    return NextResponse.json({ success: false, message: "Entry not found" });
  }

  const decrypted = await decryptNumber(entry.encryptedBlob);

  return NextResponse.json({ success: true, value: decrypted });
}
