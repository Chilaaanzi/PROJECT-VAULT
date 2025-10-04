// app/api/vault/delete/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function DELETE(req: Request) {
  const { userId, vaultId } = await req.json();

  if (!userId || !vaultId) {
    return NextResponse.json(
      { success: false, message: "Missing userId or vaultId" },
      { status: 400 },
    );
  }

  try {
    // First verify the entry belongs to the user
    const entry = await prisma.vault.findFirst({
      where: {
        id: Number(vaultId),
        ownerId: Number(userId),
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
