import { Router } from "express";
import { prisma } from "../prisma.js";
import { HttpError } from "../errors.js";
import { hashPassword } from "../password.js";
import { authenticate, requireRole } from "../auth.js";
import { createUserSchema, updateUserSchema } from "../validation.js";

export const usersRouter = Router();

// The user directory exposes email addresses — restrict it to admins.
usersRouter.use(authenticate, requireRole("ADMIN"));

// Re-exported for backwards compatibility with existing imports.
export { hashPassword };

/** Never expose passwordHash in API responses. */
const publicUser = {
  id: true,
  email: true,
  name: true,
  role: true,
  trainerId: true,
  createdAt: true,
  updatedAt: true,
} as const;

usersRouter.get("/", async (_req, res) => {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "asc" },
    select: publicUser,
  });
  res.json(users);
});

usersRouter.get("/:id", async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.params.id },
    select: {
      ...publicUser,
      bookings: {
        include: { session: { include: { course: true, trainer: true } } },
        orderBy: { createdAt: "desc" },
      },
    },
  });
  if (!user) throw new HttpError(404, "User not found");
  res.json(user);
});

usersRouter.post("/", async (req, res) => {
  const { password, ...data } = createUserSchema.parse(req.body);
  const user = await prisma.user.create({
    data: { ...data, passwordHash: hashPassword(password) },
    select: publicUser,
  });
  res.status(201).json(user);
});

usersRouter.patch("/:id", async (req, res) => {
  const { password, ...data } = updateUserSchema.parse(req.body);
  const user = await prisma.user.update({
    where: { id: req.params.id },
    data: {
      ...data,
      ...(password ? { passwordHash: hashPassword(password) } : {}),
    },
    select: publicUser,
  });
  res.json(user);
});

usersRouter.delete("/:id", async (req, res) => {
  await prisma.user.delete({ where: { id: req.params.id } });
  res.status(204).end();
});
