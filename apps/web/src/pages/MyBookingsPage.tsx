import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { api, formatDate } from "../api";
import { useAuth } from "../auth/AuthContext";
import { Badge, buttonClass } from "../components/ui";
import { bookingStatusLabel, de } from "../i18n/de";

const statusBadge: Record<string, string> = {
  CONFIRMED: "bg-brand-green/15 text-brand-green-dark",
  CANCELLED: "bg-line text-ink-muted",
};

export function MyBookingsPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: bookings, isPending } = useQuery({
    queryKey: ["bookings", "me"],
    queryFn: api.bookings.listMine,
  });

  const cancel = useMutation({
    mutationFn: api.bookings.cancel,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["bookings", "me"] }),
  });

  if (isPending) return <p className="text-ink-muted">{de.common.loading}</p>;

  return (
    <div>
      <h1 className="mb-1 text-2xl font-bold text-ink">{de.bookings.title}</h1>
      {user && (
        <p className="mb-6 text-sm text-ink-muted">
          {de.bookings.bookedAs(user.name, user.email)}
        </p>
      )}
      {!bookings || bookings.length === 0 ? (
        <p className="text-ink-muted">
          {de.bookings.empty}{" "}
          <Link
            to="/"
            className="font-medium text-brand-blue hover:text-brand-blue-light hover:underline"
          >
            {de.account.goToCatalog}
          </Link>
        </p>
      ) : (
        <div className="grid max-w-2xl gap-3">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="flex items-center justify-between rounded-xs border border-line bg-surface p-4"
            >
              <div>
                <Link
                  to={`/courses/${booking.session.course.slug}`}
                  className="font-medium text-ink hover:text-brand-blue"
                >
                  {booking.session.course.title}
                </Link>
                <p className="text-sm text-ink-muted">
                  {formatDate(booking.session.startsAt)} · {de.course.trainer}:{" "}
                  {booking.session.trainer.name}
                </p>
                <Badge className={`mt-1 ${statusBadge[booking.status]}`}>
                  {bookingStatusLabel[booking.status]}
                </Badge>
              </div>
              {booking.status === "CONFIRMED" && (
                <button
                  type="button"
                  onClick={() => cancel.mutate(booking.id)}
                  disabled={cancel.isPending}
                  className={buttonClass("outline")}
                >
                  {cancel.isPending
                    ? de.bookings.cancelling
                    : de.bookings.cancel}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
