// app/api/vault/delete/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getAuthenticatedUserId } from "@/lib/auth";
import { verifyPassword } from "@/lib/crypto";

export async function DELETE(req: Request) {
  const userId = getAuthenticatedUserId(req);
  if (!userId) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 },
    );
  }

  const { vaultId, password } = await req.json();
  if (!vaultId || typeof password !== "string") {
    return NextResponse.json(
      { success: false, message: "Missing vaultId" },
      { status: 400 },
    );
  }

  try {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return NextResponse.json(
        { success: false, message: "Incorrect password" },
        { status: 401 },
      );
    }

    // First verify the entry belongs to the user
    const entry = await prisma.vault.findFirst({
      where: {
        id: Number(vaultId),
        ownerId: userId,
      },
    });

    if (!entry) {
      return NextResponse.json(
        { success: false, message: "Entry not found or unauthorized" },
        { status: 404 },
      );
    }

    // Delete the entry
    await prisma.vault.delete({
      where: { id: Number(vaultId) },
    });

    return NextResponse.json({
      success: true,
      message: "Entry deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting entry:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 },
    );
  }
}
