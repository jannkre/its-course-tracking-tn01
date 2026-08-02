import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { api, formatDate } from "../../api";
import { Badge } from "../../components/ui";
import { bookingStatusLabel, de, formatLabel } from "../../i18n/de";

const statusBadge: Record<string, string> = {
  CONFIRMED: "bg-brand-green/15 text-brand-green-dark",
  CANCELLED: "bg-line text-ink-muted",
};

export function TrainerRosterPage() {
  const { id } = useParams<{ id: string }>();
  const {
    data: roster,
    isPending,
    error,
  } = useQuery({
    queryKey: ["roster", id],
    queryFn: () => api.sessions.roster(id ?? ""),
    enabled: !!id,
  });

  if (isPending) return <p className="text-ink-muted">{de.common.loading}</p>;
  if (error)
    return (
      <p className="text-brand-red">
        {de.common.loadError}: {error.message}
      </p>
    );

  const { session, entries } = roster;
  const confirmed = entries.filter((e) => e.status === "CONFIRMED").length;

  return (
    <div>
      <Link
        to="/trainer"
        className="text-sm font-medium text-brand-blue hover:underline"
      >
        ← {de.trainer.backToSessions}
      </Link>
      <h1 className="mt-2 text-2xl font-bold text-ink">
        {session.course.title}
      </h1>
      <p className="mt-1 text-sm text-ink-muted">
        {formatDate(session.startsAt)} · {formatLabel[session.locationType]} ·{" "}
        {session.location}
      </p>
      <p className="mt-1 text-sm font-medium text-ink">
        {de.trainer.attendees(confirmed, session.capacity)}
      </p>

      <h2 className="mt-8 mb-3 text-lg font-semibold text-ink">
        {de.trainer.rosterTitle}
      </h2>
      {entries.length === 0 ? (
        <p className="text-sm text-ink-muted">{de.trainer.emptyRoster}</p>
      ) : (
        <div className="max-w-2xl overflow-hidden rounded-xs border border-line bg-surface">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line bg-surface-muted text-xs uppercase text-ink-muted">
              <tr>
                <th className="px-4 py-2 font-medium">{de.auth.name}</th>
                <th className="px-4 py-2 font-medium">{de.auth.email}</th>
                <th className="px-4 py-2 font-medium">{de.common.status}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {entries.map((entry) => (
                <tr key={entry.bookingId}>
                  <td className="px-4 py-2 font-medium text-ink">
                    {entry.user.name}
                  </td>
                  <td className="px-4 py-2 text-ink-muted">
                    {entry.user.email}
                  </td>
                  <td className="px-4 py-2">
                    <Badge className={statusBadge[entry.status]}>
                      {bookingStatusLabel[entry.status]}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
