import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { api } from "../../api";
import { Card } from "../../components/ui";
import { de } from "../../i18n/de";

type StatCardProps = {
  label: string;
  value: number | string;
};

function StatCard({ label, value }: StatCardProps) {
  return (
    <Card className="p-5">
      <p className="text-sm text-ink-muted">{label}</p>
      <p className="mt-1 text-3xl font-bold text-ink">{value}</p>
    </Card>
  );
}

type NavCardProps = {
  to: string;
  label: string;
};

function NavCard({ to, label }: NavCardProps) {
  return (
    <Link
      to={to}
      className="rounded-xs border border-line bg-surface p-5 transition hover:border-brand-blue focus:border-brand-blue focus:outline-none"
    >
      <span className="text-lg font-semibold text-ink">{label}</span>
    </Link>
  );
}

export function AdminDashboardPage() {
  const courses = useQuery({
    queryKey: ["courses", "all"],
    queryFn: api.courses.listAll,
  });
  const sessions = useQuery({
    queryKey: ["sessions", "all"],
    queryFn: () => api.sessions.list({}),
  });
  const trainers = useQuery({
    queryKey: ["trainers"],
    queryFn: api.trainers.list,
  });

  if (courses.isPending || sessions.isPending || trainers.isPending)
    return <p className="text-ink-muted">{de.common.loading}</p>;
  if (courses.error || sessions.error || trainers.error)
    return (
      <p className="text-brand-red">
        {de.common.loadError}:{" "}
        {(courses.error ?? sessions.error ?? trainers.error)?.message}
      </p>
    );

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">{de.admin.title}</h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <StatCard label={de.admin.coursesCount} value={courses.data.length} />
        <StatCard label={de.admin.sessionsCount} value={sessions.data.length} />
        <StatCard label={de.admin.trainersCount} value={trainers.data.length} />
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <NavCard to="/admin/courses" label={de.admin.courses} />
        <NavCard to="/admin/sessions" label={de.admin.sessions} />
        <NavCard to="/admin/trainers" label={de.admin.trainers} />
      </div>
    </div>
  );
}
