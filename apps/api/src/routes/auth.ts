import { Router } from "express";
import { prisma } from "../prisma.js";
import { HttpError } from "../errors.js";
import { hashPassword, verifyPassword } from "../password.js";
import { authenticate, signToken, toRole } from "../auth.js";
import { loginSchema, registerSchema } from "../validation.js";

export const authRouter = Router();

/** Public shape returned to clients — never includes passwordHash. */
const publicUser = {
  id: true,
  email: true,
  name: true,
  role: true,
  trainerId: true,
  createdAt: true,
  updatedAt: true,
} as const;

// Self-service registration always creates a LEARNER; roles are assigned by admins/seed.
authRouter.post("/register", async (req, res) => {
  const { email, name, password } = registerSchema.parse(req.body);
  const user = await prisma.user.create({
    data: {
      email,
      name,
      passwordHash: hashPassword(password),
      role: "LEARNER",
    },
    select: publicUser,
  });
  const token = signToken({ id: user.id, role: toRole(user.role) });
  res.status(201).json({ token, user });
});

authRouter.post("/login", async (req, res) => {
  const { email, password } = loginSchema.parse(req.body);
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !verifyPassword(password, user.passwordHash)) {
    throw new HttpError(401, "E-Mail oder Passwort ist falsch");
  }
  const token = signToken({ id: user.id, role: toRole(user.role) });
  const { passwordHash: _omit, ...safe } = user;
  res.json({ token, user: safe });
});

authRouter.get("/me", authenticate, (req, res) => {
  res.json(req.user);
});

// Stateless logout: the client drops the token. Present for a future cookie flow.
authRouter.post("/logout", (_req, res) => {
  res.status(204).end();
});
