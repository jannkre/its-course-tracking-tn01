/**
 * Shared domain types used by both the API and the web frontend.
 * These mirror the Prisma schema in apps/api/prisma/schema.prisma.
 */

export type CourseLevel = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";

export type SessionLocationType = "ON_SITE" | "REMOTE";

export type BookingStatus = "CONFIRMED" | "CANCELLED";

export type UserRole = "LEARNER" | "ADMIN" | "TRAINER";

export interface AgendaItem {
  /** e.g. "09:00" */
  time: string;
  title: string;
  description?: string;
}

export interface Trainer {
  id: string;
  name: string;
  email: string;
  bio: string | null;
  expertise: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  /** Short summary shown in the catalog and detail header. */
  description: string;
  /** Long-form overview written in Markdown; null when not provided. */
  overview: string | null;
  /** Learning outcomes ("what you'll learn"). */
  objectives: string[];
  /** Required prior knowledge before attending. */
  prerequisites: string[];
  /** How the course is taught (learning methodology). */
  methodology: string[];
  /** Who the course is for; null when not provided. */
  audience: string | null;
  /** Structured agenda for the course day(s). */
  agenda: AgendaItem[];
  level: CourseLevel;
  /** Duration in hours. */
  durationHours: number;
  /** Price in EUR cents. */
  priceCents: number;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CourseSession {
  id: string;
  courseId: string;
  trainerId: string;
  startsAt: string;
  endsAt: string;
  locationType: SessionLocationType;
  /** Address or meeting URL depending on locationType. */
  location: string;
  capacity: number;
  createdAt: string;
  updatedAt: string;
  course?: Course;
  trainer?: Trainer;
  /** Seats still available (capacity minus confirmed bookings). */
  seatsAvailable?: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  /** Set for TRAINER accounts: the linked Trainer profile id. */
  trainerId: string | null;
  createdAt: string;
  updatedAt: string;
}

/** Returned by POST /api/auth/login and /register. */
export interface AuthResponse {
  token: string;
  user: User;
}

export interface Booking {
  id: string;
  userId: string;
  sessionId: string;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
  user?: User;
  session?: CourseSession;
}

/** One attendee within a session roster (GET /api/sessions/:id/roster). */
export interface RosterEntry {
  bookingId: string;
  status: BookingStatus;
  user: { id: string; name: string; email: string };
}

export interface SessionRoster {
  session: CourseSession & { course: Course; trainer: Trainer };
  entries: RosterEntry[];
}
