import { Router } from "express";
import { prisma } from "../prisma.js";
import { HttpError } from "../errors.js";
import { authenticate, requireRole } from "../auth.js";
import { createCourseSchema, updateCourseSchema } from "../validation.js";

export const coursesRouter = Router();

// Only admins may create/change/remove courses.
const adminOnly = [authenticate, requireRole("ADMIN")];

// List courses. ?published=true filters to the public catalog.
coursesRouter.get("/", async (req, res) => {
  const where =
    req.query.published !== undefined
      ? { published: req.query.published === "true" }
      : {};
  const courses = await prisma.course.findMany({
    where,
    orderBy: { title: "asc" },
    include: { _count: { select: { sessions: true } } },
  });
  res.json(courses);
});

// Get one course (by id or slug) with its upcoming sessions and trainers.
coursesRouter.get("/:id", async (req, res) => {
  const course = await prisma.course.findFirst({
    where: { OR: [{ id: req.params.id }, { slug: req.params.id }] },
    include: {
      sessions: {
        orderBy: { startsAt: "asc" },
        include: {
          trainer: true,
          _count: { select: { bookings: { where: { status: "CONFIRMED" } } } },
        },
      },
    },
  });
  if (!course) throw new HttpError(404, "Course not found");
  res.json({
    ...course,
    sessions: course.sessions.map(({ _count, ...s }) => ({
      ...s,
      seatsAvailable: s.capacity - _count.bookings,
    })),
  });
});

coursesRouter.post("/", ...adminOnly, async (req, res) => {
  const data = createCourseSchema.parse(req.body);
  const course = await prisma.course.create({ data });
  res.status(201).json(course);
});

coursesRouter.patch("/:id", ...adminOnly, async (req, res) => {
  const data = updateCourseSchema.parse(req.body);
  const course = await prisma.course.update({
    where: { id: req.params.id as string },
    data,
  });
  res.json(course);
});

coursesRouter.delete("/:id", ...adminOnly, async (req, res) => {
  await prisma.course.delete({ where: { id: req.params.id as string } });
  res.status(204).end();
});
