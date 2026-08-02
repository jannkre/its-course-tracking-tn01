import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import type { CourseLevel, SessionLocationType } from "@its/shared";
import { api, formatPrice, type SessionWithRelations } from "../api";
import { Badge, levelBadgeClass } from "../components/ui";
import { de, formatLabel, levelLabel } from "../i18n/de";

type SessionSummary = {
  upcoming: number;
  seatsAvailable: number;
  formats: Set<SessionLocationType>;
};

function summarize(sessions: SessionWithRelations[]) {
  const byCourse = new Map<string, SessionSummary>();
  for (const s of sessions) {
    const entry = byCourse.get(s.courseId) ?? {
      upcoming: 0,
      seatsAvailable: 0,
      formats: new Set<SessionLocationType>(),
    };
    entry.upcoming += 1;
    entry.seatsAvailable += Math.max(0, s.seatsAvailable);
    entry.formats.add(s.locationType);
    byCourse.set(s.courseId, entry);
  }
  return byCourse;
}

export function CatalogPage() {
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState<CourseLevel | "ALL">("ALL");
  const [format, setFormat] = useState<SessionLocationType | "ALL">("ALL");
  const [onlyUpcoming, setOnlyUpcoming] = useState(false);

  const {
    data: courses,
    isPending,
    error,
  } = useQuery({ queryKey: ["courses"], queryFn: api.courses.list });

  const { data: sessions } = useQuery({
    queryKey: ["sessions", "upcoming"],
    queryFn: () => api.sessions.list({ upcoming: true }),
  });

  const summary = useMemo(() => summarize(sessions ?? []), [sessions]);

  const filtered = useMemo(() => {
    if (!courses) return [];
    const q = search.trim().toLowerCase();
    return courses.filter((course) => {
      if (q) {
        const haystack = `${course.title} ${course.description}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (level !== "ALL" && course.level !== level) return false;
      const info = summary.get(course.id);
      if (onlyUpcoming && !info) return false;
      if (format !== "ALL" && !info?.formats.has(format)) return false;
      return true;
    });
  }, [courses, search, level, format, onlyUpcoming, summary]);

  if (isPending) return <p className="text-ink-muted">{de.common.loading}</p>;
  if (error)
    return (
      <p className="text-brand-red">
        {de.common.loadError}: {error.message}
      </p>
    );

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">{de.catalog.title}</h1>
      <p className="mt-1 text-ink-muted">{de.catalog.subtitle}</p>

      <div className="mt-6 grid gap-3 rounded-xs border border-line bg-surface p-4 sm:grid-cols-2 lg:grid-cols-4">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={de.catalog.search}
          aria-label={de.catalog.search}
          className="rounded-xs border border-line px-3 py-2 text-sm focus:border-brand-blue focus:outline-none"
        />
        <select
          value={level}
          onChange={(e) => setLevel(e.target.value as CourseLevel | "ALL")}
          aria-label={de.catalog.filterLevel}
          className="rounded-xs border border-line px-3 py-2 text-sm focus:border-brand-blue focus:outline-none"
        >
          <option value="ALL">{de.catalog.allLevels}</option>
          <option value="BEGINNER">{levelLabel.BEGINNER}</option>
          <option value="INTERMEDIATE">{levelLabel.INTERMEDIATE}</option>
          <option value="ADVANCED">{levelLabel.ADVANCED}</option>
        </select>
        <select
          value={format}
          onChange={(e) =>
            setFormat(e.target.value as SessionLocationType | "ALL")
          }
          aria-label={de.catalog.filterFormat}
          className="rounded-xs border border-line px-3 py-2 text-sm focus:border-brand-blue focus:outline-none"
        >
          <option value="ALL">{de.catalog.allFormats}</option>
          <option value="ON_SITE">{formatLabel.ON_SITE}</option>
          <option value="REMOTE">{formatLabel.REMOTE}</option>
        </select>
        <label className="flex items-center gap-2 text-sm text-ink">
          <input
            type="checkbox"
            checked={onlyUpcoming}
            onChange={(e) => setOnlyUpcoming(e.target.checked)}
            className="h-4 w-4 rounded-xs border-line"
          />
          {de.catalog.onlyUpcoming}
        </label>
      </div>

      {courses.length === 0 ? (
        <p className="mt-6 text-ink-muted">{de.catalog.empty}</p>
      ) : filtered.length === 0 ? (
        <p className="mt-6 text-ink-muted">{de.catalog.noMatches}</p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {filtered.map((course) => {
            const info = summary.get(course.id);
            return (
              <Link
                key={course.id}
                to={`/courses/${course.slug}`}
                className="group rounded-xs border border-line bg-surface p-5 transition hover:border-brand-blue"
              >
                <div className="mb-2 flex items-center justify-between">
                  <Badge className={levelBadgeClass[course.level]}>
                    {levelLabel[course.level]}
                  </Badge>
                  <span className="text-base font-bold text-ink">
                    {formatPrice(course.priceCents)}
                  </span>
                </div>
                <h2 className="text-lg font-semibold text-ink group-hover:text-brand-blue">
                  {course.title}
                </h2>
                <p className="mt-1 line-clamp-2 text-sm text-ink-muted">
                  {course.description}
                </p>
                <div className="mt-3 flex items-center justify-between text-xs text-ink-muted">
                  <span>{de.catalog.durationTotal(course.durationHours)}</span>
                  <span>
                    {info
                      ? de.catalog.hasUpcoming(info.upcoming)
                      : de.catalog.noUpcoming}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
