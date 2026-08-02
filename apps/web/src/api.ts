import type {
  AuthResponse,
  Booking,
  Course,
  CourseSession,
  SessionRoster,
  Trainer,
  User,
} from "@its/shared";

/** Course row from list endpoints, with a session count for admin/catalog. */
export type CourseListItem = Course & { _count: { sessions: number } };

/** Course as returned by GET /api/courses/:id — sessions with availability. */
export type CourseDetail = Course & {
  sessions: (CourseSession & { trainer: Trainer; seatsAvailable: number })[];
};

/** Session with its course + trainer and computed availability. */
export type SessionWithRelations = CourseSession & {
  course: Course;
  trainer: Trainer;
  seatsAvailable: number;
};

/** Trainer profile plus their sessions (GET /api/trainers/me). */
export type TrainerWithSessions = Trainer & {
  sessions: SessionWithRelations[];
};

export type BookingWithRelations = Booking & {
  session: CourseSession & { course: Course; trainer: Trainer };
};

// ---------- auth token plumbing ----------

let authToken: string | null = null;
let onUnauthorized: (() => void) | null = null;

export function setAuthToken(token: string | null): void {
  authToken = token;
}

/** Registers a callback fired when the API rejects the current token (401). */
export function setUnauthorizedHandler(handler: (() => void) | null): void {
  onUnauthorized = handler;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  headers.set("Content-Type", "application/json");
  if (authToken) headers.set("Authorization", `Bearer ${authToken}`);

  const res = await fetch(`/api${path}`, { ...init, headers });
  if (!res.ok) {
    if (res.status === 401) onUnauthorized?.();
    const body = await res.json().catch(() => ({}));
    throw new Error(
      (body as { error?: string }).error ??
        `Anfrage fehlgeschlagen (${res.status})`,
    );
  }
  return res.status === 204 ? (undefined as T) : res.json();
}

// ---------- request payload types ----------

export type CourseInput = Omit<Course, "id" | "createdAt" | "updatedAt">;

export type SessionInput = {
  courseId: string;
  trainerId: string;
  startsAt: string;
  endsAt: string;
  locationType: CourseSession["locationType"];
  location: string;
  capacity: number;
};

export type TrainerInput = {
  name: string;
  email: string;
  bio: string | null;
  expertise: string[];
};

function query(params: Record<string, string | boolean | undefined>): string {
  const q = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) q.set(key, String(value));
  }
  const s = q.toString();
  return s ? `?${s}` : "";
}

export const api = {
  auth: {
    register: (email: string, name: string, password: string) =>
      request<AuthResponse>("/auth/register", {
        method: "POST",
        body: JSON.stringify({ email, name, password }),
      }),
    login: (email: string, password: string) =>
      request<AuthResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      }),
    me: () => request<User>("/auth/me"),
  },
  courses: {
    list: () => request<CourseListItem[]>("/courses?published=true"),
    listAll: () => request<CourseListItem[]>("/courses"),
    get: (idOrSlug: string) => request<CourseDetail>(`/courses/${idOrSlug}`),
    create: (data: CourseInput) =>
      request<Course>("/courses", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id: string, data: Partial<CourseInput>) =>
      request<Course>(`/courses/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data),
      }),
    remove: (id: string) =>
      request<void>(`/courses/${id}`, { method: "DELETE" }),
  },
  sessions: {
    list: (params: { courseId?: string; upcoming?: boolean } = {}) =>
      request<SessionWithRelations[]>(`/sessions${query(params)}`),
    get: (id: string) => request<SessionWithRelations>(`/sessions/${id}`),
    roster: (id: string) => request<SessionRoster>(`/sessions/${id}/roster`),
    create: (data: SessionInput) =>
      request<SessionWithRelations>("/sessions", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id: string, data: Partial<SessionInput>) =>
      request<SessionWithRelations>(`/sessions/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data),
      }),
    remove: (id: string) =>
      request<void>(`/sessions/${id}`, { method: "DELETE" }),
  },
  trainers: {
    list: () => request<Trainer[]>("/trainers"),
    me: () => request<TrainerWithSessions>("/trainers/me"),
    create: (data: TrainerInput) =>
      request<Trainer>("/trainers", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id: string, data: Partial<TrainerInput>) =>
      request<Trainer>(`/trainers/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data),
      }),
    remove: (id: string) =>
      request<void>(`/trainers/${id}`, { method: "DELETE" }),
  },
  bookings: {
    listMine: () => request<BookingWithRelations[]>("/bookings/me"),
    create: (sessionId: string) =>
      request<Booking>("/bookings", {
        method: "POST",
        body: JSON.stringify({ sessionId }),
      }),
    cancel: (id: string) =>
      request<Booking>(`/bookings/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status: "CANCELLED" }),
      }),
  },
  users: {
    list: () => request<User[]>("/users"),
  },
};

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleString("de-DE", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function formatDay(iso: string): string {
  return new Date(iso).toLocaleDateString("de-DE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
