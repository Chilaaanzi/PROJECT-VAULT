import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { hashPassword, createToken } from "@/lib/crypto";

export async function POST(req: Request) {
  const { username, password } = await req.json();

  const existing = await prisma.user.findUnique({ where: { username } });
  if (existing) {
    return NextResponse.json({ error: "User exists" }, { status: 400 });
  }

  const user = await prisma.user.create({
    data: { username, passwordHash: hashPassword(password) },
  });

  return NextResponse.json({ userId: user.id, token: createToken(user.id) });
}
