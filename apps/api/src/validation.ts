import { z } from "zod";

// ---------- shared ----------

export const agendaItemSchema = z.object({
  time: z.string().regex(/^\d{2}:\d{2}$/, "expected HH:MM"),
  title: z.string().min(1),
  description: z.string().optional(),
});

export const idParamSchema = z.object({ id: z.string().min(1) });

// ---------- courses ----------

export const createCourseSchema = z.object({
  title: z.string().min(1),
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "expected kebab-case slug"),
  description: z.string().min(1),
  overview: z.string().nullish(),
  objectives: z.array(z.string().min(1)).default([]),
  prerequisites: z.array(z.string().min(1)).default([]),
  methodology: z.array(z.string().min(1)).default([]),
  audience: z.string().nullish(),
  agenda: z.array(agendaItemSchema).default([]),
  level: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]).default("BEGINNER"),
  durationHours: z.number().int().positive(),
  priceCents: z.number().int().nonnegative().default(0),
  published: z.boolean().default(false),
});

export const updateCourseSchema = createCourseSchema.partial();

// ---------- trainers ----------

export const createTrainerSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  bio: z.string().nullish(),
  expertise: z.array(z.string().min(1)).default([]),
});

export const updateTrainerSchema = createTrainerSchema.partial();

// ---------- sessions ----------

export const createSessionSchema = z
  .object({
    courseId: z.string().min(1),
    trainerId: z.string().min(1),
    startsAt: z.coerce.date(),
    endsAt: z.coerce.date(),
    locationType: z.enum(["ON_SITE", "REMOTE"]).default("ON_SITE"),
    location: z.string().min(1),
    capacity: z.number().int().positive(),
  })
  .refine((s) => s.endsAt > s.startsAt, {
    message: "endsAt must be after startsAt",
    path: ["endsAt"],
  });

export const updateSessionSchema = z
  .object({
    courseId: z.string().min(1),
    trainerId: z.string().min(1),
    startsAt: z.coerce.date(),
    endsAt: z.coerce.date(),
    locationType: z.enum(["ON_SITE", "REMOTE"]),
    location: z.string().min(1),
    capacity: z.number().int().positive(),
  })
  .partial()
  .refine((s) => !s.startsAt || !s.endsAt || s.endsAt > s.startsAt, {
    message: "endsAt must be after startsAt",
    path: ["endsAt"],
  });

// ---------- users ----------

export const createUserSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1),
  password: z.string().min(8),
});

export const updateUserSchema = createUserSchema.partial();

// ---------- auth ----------

export const registerSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1),
  password: z.string().min(8),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

// ---------- bookings ----------

// The learner is taken from the authenticated session, not the request body.
export const createBookingSchema = z.object({
  sessionId: z.string().min(1),
});

export const updateBookingSchema = z.object({
  status: z.enum(["CONFIRMED", "CANCELLED"]),
});
