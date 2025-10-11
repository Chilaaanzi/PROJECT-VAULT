import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const users = await prisma.user.findMany({
      include: {
        vaults: {
          orderBy: { createdAt: "asc" },
          select: { createdAt: true },
        },
      },
    });

    const result = users.map((user) => {
      const totalVaults = user.vaults.length;
      const firstCreated = totalVaults > 0 ? user.vaults[0].createdAt : null;
      const lastCreated =
        totalVaults > 0 ? user.vaults[totalVaults - 1].createdAt : null;

      return {
        id: user.id,
        username: user.username,
        totalVaults,
        firstVaultDate: firstCreated,
        lastVaultDate: lastCreated,
      };
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error fetching users:", error);
    return NextResponse.json(
      { error: "Failed to fetch users" },
      { status: 500 },
    );
  } finally {
    await prisma.$disconnect();
  }
}
