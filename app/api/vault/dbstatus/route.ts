// app/api/vault/debug/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Missing userId" },
        { status: 400 },
      );
    }

    // Ensure DB connection
    await prisma.$connect();

    // Fetch all vault entries for this user
    const vaults = await prisma.vault.findMany({
      where: { ownerId: parseInt(userId) },
      orderBy: { createdAt: "asc" }, // optional: order by creation
      select: {
        id: true,
        label: true,
        encryptedBlob: true,
        createdAt: true,
        ownerId: true,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Debug vault data fetched",
      count: vaults.length,
      raw: vaults, // raw table output
    });
  } catch (error: any) {
    console.error("Debug vault error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch debug vault",
        error: error.message,
      },
      { status: 500 },
    );
  } finally {
    await prisma.$disconnect();
  }
}
