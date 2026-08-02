import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { api, formatDate, formatPrice } from "../api";
import { useAuth } from "../auth/AuthContext";
import { Markdown } from "../components/Markdown";
import {
  Badge,
  Breadcrumb,
  buttonClass,
  Card,
  levelBadgeClass,
} from "../components/ui";
import { de, formatLabel, levelLabel } from "../i18n/de";

type Section = { id: string; label: string };

export function CourseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { user, isLearner } = useAuth();
  const [message, setMessage] = useState<string | null>(null);

  const {
    data: course,
    isPending,
    error,
  } = useQuery({
    queryKey: ["course", slug],
    queryFn: () => api.courses.get(slug ?? ""),
    enabled: !!slug,
  });

  const book = useMutation({
    mutationFn: (sessionId: string) => api.bookings.create(sessionId),
    onSuccess: () => {
      setMessage(de.course.bookingSuccess);
      queryClient.invalidateQueries({ queryKey: ["course", slug] });
      queryClient.invalidateQueries({ queryKey: ["bookings", "me"] });
    },
    onError: (e: Error) => setMessage(e.message),
  });

  if (isPending) return <p className="text-ink-muted">{de.common.loading}</p>;
  if (error)
    return (
      <p className="text-brand-red">
        {de.common.loadError}: {error.message}
      </p>
    );

  const rawSections: (Section | null)[] = [
    course.overview ? { id: "overview", label: de.course.overview } : null,
    course.objectives.length
      ? { id: "objectives", label: de.course.objectives }
      : null,
    course.prerequisites.length
      ? { id: "prerequisites", label: de.course.prerequisites }
      : null,
    course.methodology.length
      ? { id: "methodology", label: de.course.methodology }
      : null,
    course.audience ? { id: "audience", label: de.course.audience } : null,
    { id: "agenda", label: de.course.agenda },
    { id: "dates", label: de.course.upcomingDates },
  ];
  const sections = rawSections.filter((s): s is Section => s !== null);

  const hasSeats = course.sessions.some((s) => s.seatsAvailable > 0);
  const grossPrice = formatPrice(Math.round(course.priceCents * 1.19));

  return (
    <div className="grid gap-6 lg:grid-cols-[190px_minmax(0,1fr)_300px]">
      {/* Left: in-page section navigation */}
      <aside className="hidden lg:block">
        <nav
          aria-label={course.title}
          className="sticky top-4 space-y-0.5 border-l border-line pl-3 text-sm"
        >
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="block rounded-xs px-2 py-1.5 text-ink-muted hover:bg-accent-soft hover:text-brand-blue"
            >
              {s.label}
            </a>
          ))}
        </nav>
      </aside>

      {/* Center: course content */}
      <article className="min-w-0">
        <Breadcrumb
          items={[{ label: de.nav.catalog, to: "/" }, { label: course.title }]}
        />
        <div className="mt-3 flex items-center gap-2">
          <Badge className={levelBadgeClass[course.level]}>
            {levelLabel[course.level]}
          </Badge>
        </div>
        <h1 className="mt-2 text-2xl font-bold text-ink">{course.title}</h1>
        <p className="mt-2 max-w-2xl text-ink-muted">{course.description}</p>
        <p className="mt-3 text-sm text-ink-muted">
          <span aria-hidden>⏱</span> {de.course.durationLabel}:{" "}
          <span className="font-semibold text-ink">
            {de.course.hours(course.durationHours)}
          </span>
        </p>

        {course.overview && (
          <section id="overview" className="mt-8 scroll-mt-6">
            <h2 className="mb-3 text-lg font-semibold text-ink">
              {de.course.overview}
            </h2>
            <Markdown>{course.overview}</Markdown>
          </section>
        )}

        {course.objectives.length > 0 && (
          <section id="objectives" className="mt-8 scroll-mt-6">
            <h2 className="mb-3 text-lg font-semibold text-ink">
              {de.course.objectives}
            </h2>
            <ul className="max-w-2xl space-y-2">
              {course.objectives.map((item, i) => (
                <li key={i} className="flex gap-2 text-sm text-ink-muted">
                  <span aria-hidden className="mt-0.5 text-brand-green-dark">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {course.prerequisites.length > 0 && (
          <section id="prerequisites" className="mt-8 scroll-mt-6">
            <h2 className="mb-3 text-lg font-semibold text-ink">
              {de.course.prerequisites}
            </h2>
            <ul className="max-w-2xl list-disc space-y-1 pl-5 text-sm text-ink-muted">
              {course.prerequisites.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {course.methodology.length > 0 && (
          <section id="methodology" className="mt-8 scroll-mt-6">
            <h2 className="mb-3 text-lg font-semibold text-ink">
              {de.course.methodology}
            </h2>
            <ul className="max-w-2xl list-disc space-y-1 pl-5 text-sm text-ink-muted">
              {course.methodology.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {course.audience && (
          <section id="audience" className="mt-8 scroll-mt-6">
            <h2 className="mb-3 text-lg font-semibold text-ink">
              {de.course.audience}
            </h2>
            <p className="max-w-2xl text-sm text-ink-muted">
              {course.audience}
            </p>
          </section>
        )}

        <section id="agenda" className="mt-8 scroll-mt-6">
          <h2 className="mb-3 text-lg font-semibold text-ink">
            {de.course.agenda}
          </h2>
          {course.agenda.length === 0 ? (
            <p className="text-sm text-ink-muted">{de.course.agendaEmpty}</p>
          ) : (
            <ol className="max-w-2xl divide-y divide-line rounded-xs border border-line bg-surface">
              {course.agenda.map((item, i) => (
                <li key={i} className="flex gap-4 p-3">
                  <span className="w-14 shrink-0 font-mono text-sm text-brand-blue">
                    {item.time}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-ink">{item.title}</p>
                    {item.description && (
                      <p className="text-sm text-ink-muted">
                        {item.description}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          )}
        </section>

        <section id="dates" className="mt-8 scroll-mt-6">
          <h2 className="mb-3 text-lg font-semibold text-ink">
            {de.course.upcomingDates}
          </h2>
          {message && (
            <p className="mb-3 rounded-xs bg-accent-soft px-3 py-2 text-sm text-brand-blue">
              {message}
            </p>
          )}
          {course.sessions.length === 0 ? (
            <p className="text-sm text-ink-muted">{de.course.noDates}</p>
          ) : (
            <div className="grid max-w-2xl gap-3">
              {course.sessions.map((session) => {
                const soldOut = session.seatsAvailable <= 0;
                return (
                  <div
                    key={session.id}
                    className="flex items-center justify-between rounded-xs border border-line bg-surface p-4"
                  >
                    <div>
                      <p className="font-medium text-ink">
                        {formatDate(session.startsAt)}
                      </p>
                      <p className="text-sm text-ink-muted">
                        {session.locationType === "REMOTE"
                          ? formatLabel.REMOTE
                          : session.location}{" "}
                        · {de.course.trainer}: {session.trainer.name}
                      </p>
                      <p className="mt-1 text-xs text-ink-muted">
                        {de.course.seatsLeft(
                          session.seatsAvailable,
                          session.capacity,
                        )}
                      </p>
                    </div>
                    {!user ? (
                      <button
                        type="button"
                        onClick={() =>
                          navigate(
                            `/login?redirect=${encodeURIComponent(`/courses/${course.slug}`)}`,
                          )
                        }
                        className={buttonClass("outline")}
                      >
                        {de.course.loginToBook}
                      </button>
                    ) : isLearner ? (
                      <button
                        type="button"
                        onClick={() => book.mutate(session.id)}
                        disabled={soldOut || book.isPending}
                        className={buttonClass("book")}
                      >
                        {soldOut
                          ? de.course.fullyBooked
                          : book.isPending
                            ? de.course.booking
                            : de.course.book}
                      </button>
                    ) : soldOut ? (
                      <span className="text-sm font-medium text-ink-muted">
                        {de.course.fullyBooked}
                      </span>
                    ) : null}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </article>

      {/* Right: booking box */}
      <aside>
        <div className="sticky top-4">
          <Card className="p-4">
            <p className="flex items-center gap-2 text-sm font-semibold">
              {hasSeats ? (
                <>
                  <span aria-hidden className="text-brand-green-dark">
                    ✓
                  </span>
                  <span className="text-brand-green-dark">
                    {de.course.booked.available}
                  </span>
                </>
              ) : (
                <span className="text-ink-muted">
                  {de.course.booked.noneYet}
                </span>
              )}
            </p>

            <div className="mt-4 border-t border-line pt-4">
              <p className="text-2xl font-bold text-brand-orange">
                {formatPrice(course.priceCents)}
              </p>
              <p className="text-xs text-ink-muted">
                {de.course.booked.pricePerPerson}
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                {de.course.booked.grossNote(grossPrice)}
              </p>
            </div>

            <div className="mt-4 border-t border-line pt-4">
              <p className="mb-2 text-xs font-semibold tracking-wide text-ink-muted uppercase">
                {de.course.booked.chooseDate}
              </p>
              {course.sessions.length === 0 ? (
                <p className="text-sm text-ink-muted">{de.course.noDates}</p>
              ) : (
                <ul className="space-y-2">
                  {course.sessions.map((session) => {
                    const soldOut = session.seatsAvailable <= 0;
                    return (
                      <li
                        key={session.id}
                        className="rounded-xs border border-line p-2"
                      >
                        <p className="text-sm font-medium text-ink">
                          {formatDate(session.startsAt)}
                        </p>
                        <p className="text-xs text-ink-muted">
                          {session.locationType === "REMOTE"
                            ? formatLabel.REMOTE
                            : session.location}
                        </p>
                        {!user ? (
                          <button
                            type="button"
                            onClick={() =>
                              navigate(
                                `/login?redirect=${encodeURIComponent(`/courses/${course.slug}`)}`,
                              )
                            }
                            className={buttonClass("outline", "mt-2 w-full")}
                          >
                            {de.course.loginToBook}
                          </button>
                        ) : isLearner ? (
                          <button
                            type="button"
                            onClick={() => book.mutate(session.id)}
                            disabled={soldOut || book.isPending}
                            className={buttonClass("book", "mt-2 w-full")}
                          >
                            {soldOut ? de.course.fullyBooked : de.course.book}
                          </button>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <button
              type="button"
              className={buttonClass("secondary", "mt-4 w-full")}
              disabled
            >
              🔖 {de.course.booked.wishlist}
            </button>
          </Card>
        </div>
      </aside>
    </div>
  );
}
