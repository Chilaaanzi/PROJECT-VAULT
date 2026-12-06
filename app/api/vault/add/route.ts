import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { encryptNumber } from "@/lib/paillier";
import { getAuthenticatedUserId } from "@/lib/auth";

export async function POST(req: Request) {
  const userId = getAuthenticatedUserId(req);
  if (!userId) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const { label, number } = await req.json();
  if (!label?.trim() || typeof number !== "string" && typeof number !== "number") {
    return NextResponse.json(
      { success: false, message: "Missing data" },
      { status: 400 },
    );
  }

  try {
    const encryptedBlob = await encryptNumber(number);
    await prisma.vault.create({
      data: { ownerId: userId, label: label.trim(), encryptedBlob },
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Number must be a non-negative integer" },
      { status: 400 },
    );
  }

  return NextResponse.json({ success: true });
}
