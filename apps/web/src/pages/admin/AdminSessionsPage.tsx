import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { SessionLocationType } from "@its/shared";
import { api, formatDate, type SessionInput } from "../../api";
import { buttonClass } from "../../components/ui";
import { de, formatLabel } from "../../i18n/de";

const locationTypes: SessionLocationType[] = ["ON_SITE", "REMOTE"];

const inputClass =
  "w-full rounded-xs border border-line px-3 py-2 text-sm focus:border-brand-blue focus:outline-none";
const labelClass = "block text-sm font-medium text-ink";

/** Convert a datetime-local value (no timezone) to an ISO string. */
function localToIso(value: string): string {
  return new Date(value).toISOString();
}

export function AdminSessionsPage() {
  const queryClient = useQueryClient();

  const [courseId, setCourseId] = useState("");
  const [trainerId, setTrainerId] = useState("");
  const [startsAt, setStartsAt] = useState("");
  const [endsAt, setEndsAt] = useState("");
  const [locationType, setLocationType] =
    useState<SessionLocationType>("ON_SITE");
  const [location, setLocation] = useState("");
  const [capacity, setCapacity] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const sessions = useQuery({
    queryKey: ["sessions", "all"],
    queryFn: () => api.sessions.list({}),
  });
  const courses = useQuery({
    queryKey: ["courses", "all"],
    queryFn: api.courses.listAll,
  });
  const trainers = useQuery({
    queryKey: ["trainers"],
    queryFn: api.trainers.list,
  });

  const create = useMutation({
    mutationFn: (data: SessionInput) => api.sessions.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sessions", "all"] });
      setStartsAt("");
      setEndsAt("");
      setLocation("");
      setCapacity(0);
    },
    onError: (e: Error) => setErrorMessage(e.message),
  });

  const remove = useMutation({
    mutationFn: (id: string) => api.sessions.remove(id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["sessions", "all"] }),
    onError: (e: Error) => setErrorMessage(e.message),
  });

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setErrorMessage(null);
    create.mutate({
      courseId,
      trainerId,
      startsAt: localToIso(startsAt),
      endsAt: localToIso(endsAt),
      locationType,
      location,
      capacity,
    });
  }

  if (sessions.isPending || courses.isPending || trainers.isPending)
    return <p className="text-ink-muted">{de.common.loading}</p>;
  if (sessions.error || courses.error || trainers.error)
    return (
      <p className="text-brand-red">
        {de.common.loadError}:{" "}
        {(sessions.error ?? courses.error ?? trainers.error)?.message}
      </p>
    );

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-ink">{de.admin.sessions}</h1>

      {errorMessage && (
        <p className="mb-4 rounded-xs bg-brand-red/10 px-3 py-2 text-sm text-brand-red">
          {errorMessage}
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        className="mb-8 grid gap-4 rounded-xs border border-line bg-surface p-5"
      >
        <h2 className="text-sm font-semibold text-ink">
          {de.admin.newSession}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="course" className={labelClass}>
              {de.admin.fields.course}
            </label>
            <select
              id="course"
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              required
              className={`mt-1 ${inputClass}`}
            >
              <option value="" disabled>
                {de.common.none}
              </option>
              {courses.data.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="trainer" className={labelClass}>
              {de.admin.fields.trainer}
            </label>
            <select
              id="trainer"
              value={trainerId}
              onChange={(e) => setTrainerId(e.target.value)}
              required
              className={`mt-1 ${inputClass}`}
            >
              <option value="" disabled>
                {de.common.none}
              </option>
              {trainers.data.map((trainer) => (
                <option key={trainer.id} value={trainer.id}>
                  {trainer.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="startsAt" className={labelClass}>
              {de.admin.fields.startsAt}
            </label>
            <input
              id="startsAt"
              type="datetime-local"
              value={startsAt}
              onChange={(e) => setStartsAt(e.target.value)}
              required
              className={`mt-1 ${inputClass}`}
            />
          </div>

          <div>
            <label htmlFor="endsAt" className={labelClass}>
              {de.admin.fields.endsAt}
            </label>
            <input
              id="endsAt"
              type="datetime-local"
              value={endsAt}
              onChange={(e) => setEndsAt(e.target.value)}
              required
              className={`mt-1 ${inputClass}`}
            />
          </div>

          <div>
            <label htmlFor="locationType" className={labelClass}>
              {de.admin.fields.locationType}
            </label>
            <select
              id="locationType"
              value={locationType}
              onChange={(e) =>
                setLocationType(e.target.value as SessionLocationType)
              }
              className={`mt-1 ${inputClass}`}
            >
              {locationTypes.map((type) => (
                <option key={type} value={type}>
                  {formatLabel[type]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="location" className={labelClass}>
              {de.admin.fields.location}
            </label>
            <input
              id="location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
              className={`mt-1 ${inputClass}`}
            />
          </div>

          <div>
            <label htmlFor="capacity" className={labelClass}>
              {de.admin.fields.capacity}
            </label>
            <input
              id="capacity"
              type="number"
              min={1}
              value={capacity}
              onChange={(e) => setCapacity(Number(e.target.value))}
              required
              className={`mt-1 ${inputClass}`}
            />
          </div>
        </div>

        <div>
          <button
            type="submit"
            disabled={create.isPending}
            className={buttonClass("primary")}
          >
            {create.isPending ? de.common.saving : de.common.create}
          </button>
        </div>
      </form>

      {sessions.data.length === 0 ? (
        <p className="text-ink-muted">{de.admin.emptySessions}</p>
      ) : (
        <div className="overflow-hidden rounded-xs border border-line bg-surface">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line text-left text-ink-muted">
                <th className="px-4 py-3 font-medium">
                  {de.admin.fields.course}
                </th>
                <th className="px-4 py-3 font-medium">
                  {de.admin.fields.trainer}
                </th>
                <th className="px-4 py-3 font-medium">
                  {de.admin.fields.startsAt}
                </th>
                <th className="px-4 py-3 font-medium">
                  {de.admin.fields.locationType}
                </th>
                <th className="px-4 py-3 font-medium">
                  {de.admin.fields.location}
                </th>
                <th className="px-4 py-3 font-medium">
                  {de.admin.fields.capacity}
                </th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {sessions.data.map((session) => (
                <tr key={session.id}>
                  <td className="px-4 py-3 font-medium text-ink">
                    {session.course.title}
                  </td>
                  <td className="px-4 py-3 text-ink-muted">
                    {session.trainer.name}
                  </td>
                  <td className="px-4 py-3 text-ink-muted">
                    {formatDate(session.startsAt)}
                  </td>
                  <td className="px-4 py-3 text-ink-muted">
                    {formatLabel[session.locationType]}
                  </td>
                  <td className="px-4 py-3 text-ink-muted">
                    {session.location}
                  </td>
                  <td className="px-4 py-3 text-ink-muted">
                    {session.seatsAvailable} / {session.capacity}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(de.common.confirmDelete))
                            remove.mutate(session.id);
                        }}
                        disabled={remove.isPending}
                        className="rounded-xs border border-brand-red px-3 py-1.5 text-xs font-semibold text-brand-red hover:bg-brand-red/10 disabled:opacity-50"
                      >
                        {de.common.delete}
                      </button>
                    </div>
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
