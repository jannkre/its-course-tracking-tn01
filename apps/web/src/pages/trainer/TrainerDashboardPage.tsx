import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import type { SessionWithRelations } from "../../api";
import { api, formatDate } from "../../api";
import { buttonClass, Card } from "../../components/ui";
import { de, formatLabel } from "../../i18n/de";

function SessionCard({ session }: { session: SessionWithRelations }) {
  return (
    <Card className="flex items-center justify-between p-4">
      <div>
        <p className="font-medium text-ink">{session.course.title}</p>
        <p className="text-sm text-ink-muted">
          {formatDate(session.startsAt)} · {formatLabel[session.locationType]} ·{" "}
          {session.location}
        </p>
        <p className="mt-1 text-xs text-ink-muted">
          {de.trainer.attendees(
            session.capacity - session.seatsAvailable,
            session.capacity,
          )}
        </p>
      </div>
      <Link
        to={`/trainer/sessions/${session.id}`}
        className={buttonClass("outline")}
      >
        {de.trainer.viewRoster}
      </Link>
    </Card>
  );
}

export function TrainerDashboardPage() {
  const {
    data: trainer,
    isPending,
    error,
  } = useQuery({ queryKey: ["trainer", "me"], queryFn: api.trainers.me });

  if (isPending) return <p className="text-ink-muted">{de.common.loading}</p>;
  if (error)
    return (
      <p className="text-brand-red">
        {de.common.loadError}: {error.message}
      </p>
    );

  const now = Date.now();
  const upcoming = trainer.sessions.filter(
    (s) => new Date(s.startsAt).getTime() >= now,
  );
  const past = trainer.sessions.filter(
    (s) => new Date(s.startsAt).getTime() < now,
  );

  return (
    <div>
      <h1 className="mb-1 text-2xl font-bold text-ink">{de.trainer.title}</h1>
      <p className="mb-6 text-sm text-ink-muted">{trainer.name}</p>

      {trainer.sessions.length === 0 ? (
        <p className="text-ink-muted">{de.trainer.none}</p>
      ) : (
        <div className="grid gap-8">
          <section>
            <h2 className="mb-3 text-lg font-semibold text-ink">
              {de.trainer.upcoming}
            </h2>
            {upcoming.length === 0 ? (
              <p className="text-sm text-ink-muted">{de.trainer.none}</p>
            ) : (
              <div className="grid max-w-2xl gap-3">
                {upcoming.map((s) => (
                  <SessionCard key={s.id} session={s} />
                ))}
              </div>
            )}
          </section>
          {past.length > 0 && (
            <section>
              <h2 className="mb-3 text-lg font-semibold text-ink">
                {de.trainer.past}
              </h2>
              <div className="grid max-w-2xl gap-3 opacity-75">
                {past.map((s) => (
                  <SessionCard key={s.id} session={s} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
