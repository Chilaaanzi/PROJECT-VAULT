// app/api/vault/check/route.ts
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { decryptNumber } from "@/lib/paillier";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { userId, vaultId, number } = body;

  try {
    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Missing userId" },
        { status: 400 },
      );
    }

    if (vaultId) {
      // Fetch a single entry by vaultId and user
      const entry = await prisma.vault.findFirst({
        where: { id: Number(vaultId), ownerId: Number(userId) },
      });

      if (!entry) {
        return NextResponse.json({ success: false, message: "Not found" });
      }

      const decrypted = await decryptNumber(entry.encryptedBlob); // await decrypt
      return NextResponse.json({
        success: true,
        value: decrypted,
        label: entry.label,
      });
    } else if (number) {
      // Fetch all entries for the user
      const entries = await prisma.vault.findMany({
        where: { ownerId: Number(userId) },
      });

      // Check if any entry matches the number when decrypted
      // Decrypt all entries and compare
      const decryptedEntries = await Promise.all(
        entries.map(async (e) => ({
          ...e,
          decrypted: await decryptNumber(e.encryptedBlob),
        })),
      );

      const matchEntry = decryptedEntries.find(
        (e) => e.decrypted === Number(number),
      );

      return NextResponse.json({
        match: !!matchEntry,
        label: matchEntry?.label,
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
