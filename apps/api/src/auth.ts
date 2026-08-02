import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { prisma } from "./prisma.js";
import { HttpError } from "./errors.js";

export type Role = "LEARNER" | "ADMIN" | "TRAINER";

const ROLES: readonly string[] = ["LEARNER", "ADMIN", "TRAINER"];

/**
 * SQLite has no enum type, so `User.role` is stored as a plain string and comes
 * back untyped. Values are constrained on write (zod schemas, seed); anything
 * unexpected in the database falls back to the least privileged role.
 */
export function toRole(value: string): Role {
  return ROLES.includes(value) ? (value as Role) : "LEARNER";
}

/** Shape attached to req.user once authenticated. */
export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: Role;
  trainerId: string | null;
}

const authUserSelect = {
  id: true,
  email: true,
  name: true,
  role: true,
  trainerId: true,
} as const;

const JWT_SECRET = process.env.JWT_SECRET ?? "dev-insecure-secret-change-me";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? "7d";

if (!process.env.JWT_SECRET) {
  // eslint-disable-next-line no-console
  console.warn(
    "[auth] JWT_SECRET is not set — using an insecure development fallback.",
  );
}

export function signToken(user: { id: string; role: Role }): string {
  return jwt.sign({ sub: user.id, role: user.role }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  } as jwt.SignOptions);
}

/** Extracts and verifies the Bearer token, returning the user id, or null. */
function userIdFromRequest(authHeader: string | undefined): string | null {
  if (!authHeader?.startsWith("Bearer ")) return null;
  const token = authHeader.slice("Bearer ".length).trim();
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    if (typeof payload === "object" && typeof payload.sub === "string") {
      return payload.sub;
    }
    return null;
  } catch {
    return null;
  }
}

async function loadUser(id: string): Promise<AuthUser | null> {
  const user = await prisma.user.findUnique({
    where: { id },
    select: authUserSelect,
  });
  return user ? { ...user, role: toRole(user.role) } : null;
}

/** Requires a valid token; attaches req.user or throws 401. */
export const authenticate: RequestHandler = async (req, _res, next) => {
  try {
    const id = userIdFromRequest(req.headers.authorization);
    if (!id) throw new HttpError(401, "Nicht angemeldet");
    const user = await loadUser(id);
    if (!user) throw new HttpError(401, "Nicht angemeldet");
    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
};

/** Attaches req.user when a valid token is present, but never blocks. */
export const optionalAuthenticate: RequestHandler = async (req, _res, next) => {
  try {
    const id = userIdFromRequest(req.headers.authorization);
    if (id) {
      const user = await loadUser(id);
      if (user) req.user = user;
    }
    next();
  } catch {
    next();
  }
};

/** Guard factory: requires an authenticated user whose role is allowed. */
export function requireRole(...roles: Role[]): RequestHandler {
  return (req, _res, next) => {
    if (!req.user) return next(new HttpError(401, "Nicht angemeldet"));
    if (!roles.includes(req.user.role)) {
      return next(new HttpError(403, "Kein Zugriff"));
    }
    next();
  };
}
