import { Router } from "express";
import { prisma } from "../prisma.js";
import { HttpError } from "../errors.js";
import { authenticate, requireRole } from "../auth.js";
import { createTrainerSchema, updateTrainerSchema } from "../validation.js";

export const trainersRouter = Router();

const adminOnly = [authenticate, requireRole("ADMIN")];

trainersRouter.get("/", async (_req, res) => {
  const trainers = await prisma.trainer.findMany({ orderBy: { name: "asc" } });
  res.json(trainers);
});

// The logged-in trainer's own profile with their sessions (dashboard call).
trainersRouter.get(
  "/me",
  authenticate,
  requireRole("TRAINER"),
  async (req, res) => {
    if (!req.user?.trainerId) {
      throw new HttpError(404, "Kein Trainerprofil verknüpft");
    }
    const trainer = await prisma.trainer.findUnique({
      where: { id: req.user.trainerId },
      include: {
        sessions: {
          orderBy: { startsAt: "asc" },
          include: {
            course: true,
            _count: {
              select: { bookings: { where: { status: "CONFIRMED" } } },
            },
          },
        },
      },
    });
    if (!trainer) throw new HttpError(404, "Trainer nicht gefunden");
    res.json({
      ...trainer,
      sessions: trainer.sessions.map(({ _count, ...s }) => ({
        ...s,
        seatsAvailable: s.capacity - _count.bookings,
      })),
    });
  },
);

trainersRouter.get("/:id", async (req, res) => {
  const trainer = await prisma.trainer.findUnique({
    where: { id: req.params.id },
    include: {
      sessions: { orderBy: { startsAt: "asc" }, include: { course: true } },
    },
  });
  if (!trainer) throw new HttpError(404, "Trainer nicht gefunden");
  res.json(trainer);
});

trainersRouter.post("/", ...adminOnly, async (req, res) => {
  const data = createTrainerSchema.parse(req.body);
  const trainer = await prisma.trainer.create({ data });
  res.status(201).json(trainer);
});

trainersRouter.patch("/:id", ...adminOnly, async (req, res) => {
  const data = updateTrainerSchema.parse(req.body);
  const trainer = await prisma.trainer.update({
    where: { id: req.params.id as string },
    data,
  });
  res.json(trainer);
});

trainersRouter.delete("/:id", ...adminOnly, async (req, res) => {
  // onDelete: Restrict on Session.trainer surfaces as a 409 via the error handler
  await prisma.trainer.delete({ where: { id: req.params.id as string } });
  res.status(204).end();
});
