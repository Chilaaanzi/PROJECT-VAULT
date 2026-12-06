import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getAuthenticatedUserId } from "@/lib/auth";

export async function GET(req: Request) {
  const userId = getAuthenticatedUserId(req);
  if (!userId) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 },
    );
  }

  try {
    const count = await prisma.vault.count({ where: { ownerId: userId } });
    return NextResponse.json({
      success: true,
      message: "Vault status fetched",
      count,
    });
  } catch (error) {
    console.error("Vault status error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch vault status" },
      { status: 500 },
    );
  }
}
