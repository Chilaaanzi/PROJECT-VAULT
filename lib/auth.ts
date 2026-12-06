import { verifyToken } from "@/lib/crypto";

export function getAuthenticatedUserId(req: Request): number | null {
  const authorization = req.headers.get("authorization");
  if (!authorization?.startsWith("Bearer ")) {
    return null;
  }

  const payload = verifyToken(authorization.slice("Bearer ".length));
  return payload?.userId ?? null;
}
