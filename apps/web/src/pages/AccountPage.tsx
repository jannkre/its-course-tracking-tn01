import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../auth/AuthContext";
import { Badge, buttonClass, Card } from "../components/ui";
import { de } from "../i18n/de";

export function AccountPage() {
  const { user } = useAuth();
  const { data: bookings } = useQuery({
    queryKey: ["bookings", "me"],
    queryFn: api.bookings.listMine,
  });

  if (!user) return null;

  const confirmed =
    bookings?.filter((b) => b.status === "CONFIRMED").length ?? 0;

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold">{de.account.title}</h1>
      <Card className="p-6">
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium text-ink-muted">
              {de.auth.name}
            </dt>
            <dd className="text-sm font-medium text-ink">{user.name}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-ink-muted">
              {de.auth.email}
            </dt>
            <dd className="text-sm font-medium text-ink">{user.email}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-ink-muted">
              {de.account.role}
            </dt>
            <dd className="text-sm font-medium">
              <Badge className="bg-brand-blue/15 text-brand-blue">
                {de.roles[user.role]}
              </Badge>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-ink-muted">
              {de.account.confirmedBookings}
            </dt>
            <dd className="text-sm font-medium">
              <Badge className="bg-brand-green/15 text-brand-green-dark">
                {confirmed}
              </Badge>
            </dd>
          </div>
        </dl>
      </Card>
      <div className="mt-6 flex gap-3">
        <Link to="/bookings" className={buttonClass("primary")}>
          {de.account.goToBookings}
        </Link>
        <Link to="/" className={buttonClass("outline")}>
          {de.account.goToCatalog}
        </Link>
      </div>
    </div>
  );
}
