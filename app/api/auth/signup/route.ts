import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { hashPassword, createToken } from "@/lib/crypto";

export async function POST(req: Request) {
  const body = await req.json();
  const username =
    typeof body?.username === "string" ? body.username.trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";

  if (username.length < 3 || username.length > 50) {
    return NextResponse.json(
      { error: "Username must be 3 to 50 characters" },
      { status: 400 },
    );
  }
  if (password.length < 8) {
    return NextResponse.json(
      { error: "Password must be at least 8 characters" },
      { status: 400 },
    );
  }

  const existing = await prisma.user.findUnique({ where: { username } });
  if (existing) {
    return NextResponse.json({ error: "User exists" }, { status: 400 });
  }

  const user = await prisma.user.create({
    data: { username, passwordHash: hashPassword(password) },
  });

  return NextResponse.json({ userId: user.id, token: createToken(user.id) });
}
