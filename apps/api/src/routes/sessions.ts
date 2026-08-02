import { Router } from "express";
import { prisma } from "../prisma.js";
import { HttpError } from "../errors.js";
import { authenticate, requireRole } from "../auth.js";
import { createSessionSchema, updateSessionSchema } from "../validation.js";

export const sessionsRouter = Router();

const adminOnly = [authenticate, requireRole("ADMIN")];

const withAvailability = {
  course: true,
  trainer: true,
  _count: { select: { bookings: { where: { status: "CONFIRMED" as const } } } },
};

function serialize<
  T extends { capacity: number; _count: { bookings: number } },
>({ _count, ...session }: T) {
  return { ...session, seatsAvailable: session.capacity - _count.bookings };
}

// List sessions. Filters: ?courseId=..., ?trainerId=..., ?upcoming=true
sessionsRouter.get("/", async (req, res) => {
  const { courseId, trainerId, upcoming } = req.query;
  const sessions = await prisma.session.findMany({
    where: {
      ...(typeof courseId === "string" ? { courseId } : {}),
      ...(typeof trainerId === "string" ? { trainerId } : {}),
      ...(upcoming === "true" ? { startsAt: { gte: new Date() } } : {}),
    },
    orderBy: { startsAt: "asc" },
    include: withAvailability,
  });
  res.json(sessions.map(serialize));
});

sessionsRouter.get("/:id", async (req, res) => {
  const session = await prisma.session.findUnique({
    where: { id: req.params.id },
    include: withAvailability,
  });
  if (!session) throw new HttpError(404, "Sitzung nicht gefunden");
  res.json(serialize(session));
});

// Attendee roster for a session. Admins see any; trainers only their own.
sessionsRouter.get(
  "/:id/roster",
  authenticate,
  requireRole("ADMIN", "TRAINER"),
  async (req, res) => {
    const id = req.params.id as string;
    const session = await prisma.session.findUnique({
      where: { id },
      include: {
        course: true,
        trainer: true,
        bookings: {
          orderBy: { createdAt: "asc" },
          include: { user: { select: { id: true, name: true, email: true } } },
        },
      },
    });
    if (!session) throw new HttpError(404, "Sitzung nicht gefunden");
    if (
      req.user!.role === "TRAINER" &&
      session.trainerId !== req.user!.trainerId
    ) {
      throw new HttpError(403, "Kein Zugriff auf diese Sitzung");
    }
    const { bookings, ...rest } = session;
    res.json({
      session: rest,
      entries: bookings.map((b) => ({
        bookingId: b.id,
        status: b.status,
        user: b.user,
      })),
    });
  },
);

sessionsRouter.post("/", ...adminOnly, async (req, res) => {
  const data = createSessionSchema.parse(req.body);
  const session = await prisma.session.create({
    data,
    include: withAvailability,
  });
  res.status(201).json(serialize(session));
});

sessionsRouter.patch("/:id", ...adminOnly, async (req, res) => {
  const data = updateSessionSchema.parse(req.body);
  const session = await prisma.session.update({
    where: { id: req.params.id as string },
    data,
    include: withAvailability,
  });
  res.json(serialize(session));
});

sessionsRouter.delete("/:id", ...adminOnly, async (req, res) => {
  await prisma.session.delete({ where: { id: req.params.id as string } });
  res.status(204).end();
});
