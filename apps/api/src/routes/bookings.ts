import { Router } from "express";
import { Prisma } from "@prisma/client";
import { prisma } from "../prisma.js";
import { HttpError } from "../errors.js";
import { authenticate } from "../auth.js";
import { createBookingSchema, updateBookingSchema } from "../validation.js";

export const bookingsRouter = Router();

// Every booking route requires a logged-in user.
bookingsRouter.use(authenticate);

const withRelations = {
  user: { select: { id: true, email: true, name: true } },
  session: { include: { course: true, trainer: true } },
};

// The caller's own bookings (learner dashboard / "Meine Buchungen").
bookingsRouter.get("/me", async (req, res) => {
  const bookings = await prisma.booking.findMany({
    where: { userId: req.user!.id },
    orderBy: { createdAt: "desc" },
    include: withRelations,
  });
  res.json(bookings);
});

// List bookings. LEARNER: own only. ADMIN: any filter. TRAINER: own sessions only.
bookingsRouter.get("/", async (req, res) => {
  const user = req.user!;
  const { userId, sessionId } = req.query;

  const where: Prisma.BookingWhereInput = {};
  if (user.role === "LEARNER") {
    where.userId = user.id;
  } else if (user.role === "ADMIN") {
    if (typeof userId === "string") where.userId = userId;
    if (typeof sessionId === "string") where.sessionId = sessionId;
  } else {
    // TRAINER may only inspect a specific session they own.
    if (typeof sessionId !== "string") {
      throw new HttpError(400, "sessionId ist erforderlich");
    }
    const session = await prisma.session.findUnique({
      where: { id: sessionId },
      select: { trainerId: true },
    });
    if (!session || session.trainerId !== user.trainerId) {
      throw new HttpError(403, "Kein Zugriff auf diese Sitzung");
    }
    where.sessionId = sessionId;
  }

  const bookings = await prisma.booking.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: withRelations,
  });
  res.json(bookings);
});

bookingsRouter.get("/:id", async (req, res) => {
  const booking = await prisma.booking.findUnique({
    where: { id: req.params.id },
    include: withRelations,
  });
  if (!booking) throw new HttpError(404, "Buchung nicht gefunden");
  if (req.user!.role !== "ADMIN" && booking.userId !== req.user!.id) {
    throw new HttpError(403, "Kein Zugriff");
  }
  res.json(booking);
});

// Create a booking for the current user, enforcing seat availability.
bookingsRouter.post("/", async (req, res) => {
  const { sessionId } = createBookingSchema.parse(req.body);
  const userId = req.user!.id;

  const booking = await prisma.$transaction(
    async (tx) => {
      const session = await tx.session.findUnique({
        where: { id: sessionId },
        include: {
          _count: {
            select: { bookings: { where: { status: "CONFIRMED" } } },
          },
        },
      });
      if (!session) throw new HttpError(404, "Sitzung nicht gefunden");
      if (session._count.bookings >= session.capacity) {
        throw new HttpError(409, "Diese Sitzung ist ausgebucht");
      }
      return tx.booking.create({
        data: { userId, sessionId },
        include: withRelations,
      });
    },
    { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
  );

  res.status(201).json(booking);
});

// Update booking status (confirm again / cancel). Owner or admin only.
bookingsRouter.patch("/:id", async (req, res) => {
  const { status } = updateBookingSchema.parse(req.body);
  const user = req.user!;

  const booking = await prisma.$transaction(
    async (tx) => {
      const existing = await tx.booking.findUnique({
        where: { id: req.params.id },
        include: {
          session: {
            include: {
              _count: {
                select: { bookings: { where: { status: "CONFIRMED" } } },
              },
            },
          },
        },
      });
      if (!existing) throw new HttpError(404, "Buchung nicht gefunden");
      if (user.role !== "ADMIN" && existing.userId !== user.id) {
        throw new HttpError(403, "Kein Zugriff");
      }
      // Re-confirming a cancelled booking must not overbook the session.
      if (
        status === "CONFIRMED" &&
        existing.status === "CANCELLED" &&
        existing.session._count.bookings >= existing.session.capacity
      ) {
        throw new HttpError(409, "Diese Sitzung ist ausgebucht");
      }
      return tx.booking.update({
        where: { id: req.params.id },
        data: { status },
        include: withRelations,
      });
    },
    { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
  );

  res.json(booking);
});

bookingsRouter.delete("/:id", async (req, res) => {
  const existing = await prisma.booking.findUnique({
    where: { id: req.params.id },
    select: { userId: true },
  });
  if (!existing) throw new HttpError(404, "Buchung nicht gefunden");
  if (req.user!.role !== "ADMIN" && existing.userId !== req.user!.id) {
    throw new HttpError(403, "Kein Zugriff");
  }
  await prisma.booking.delete({ where: { id: req.params.id } });
  res.status(204).end();
});
