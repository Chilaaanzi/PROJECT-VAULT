import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { encryptNumber } from "@/lib/paillier";

export async function POST(req: Request) {
  const { userId, label, number } = await req.json();
  if (!userId || !label || !number) {
    return NextResponse.json(
      { success: false, message: "Missing data" },
      { status: 400 },
    );
  }

  const encryptedBlob = await encryptNumber(Number(number));

  await prisma.vault.create({
    data: {
      ownerId: Number(userId),
      label,
      encryptedBlob,
    },
  });

  return NextResponse.json({ success: true });
}
