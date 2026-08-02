import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import type { AgendaItem, CourseLevel } from "@its/shared";
import { api, type CourseInput } from "../../api";
import { buttonClass } from "../../components/ui";
import { de, levelLabel } from "../../i18n/de";

const levels: CourseLevel[] = ["BEGINNER", "INTERMEDIATE", "ADVANCED"];

const inputClass =
  "w-full rounded-xs border border-line px-3 py-2 text-sm focus:border-brand-blue focus:outline-none";
const labelClass = "block text-sm font-medium text-ink";

/** Split a textarea value into trimmed, non-empty lines. */
function toLines(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export function AdminCourseFormPage() {
  const { id } = useParams<{ id: string }>();
  const isEdit = !!id;
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [overview, setOverview] = useState("");
  const [objectives, setObjectives] = useState("");
  const [prerequisites, setPrerequisites] = useState("");
  const [methodology, setMethodology] = useState("");
  const [audience, setAudience] = useState("");
  const [level, setLevel] = useState<CourseLevel>("BEGINNER");
  const [durationHours, setDurationHours] = useState(0);
  const [priceEuros, setPriceEuros] = useState(0);
  const [published, setPublished] = useState(false);
  const [agenda, setAgenda] = useState<AgendaItem[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    data: course,
    isPending: isLoadingCourse,
    error: loadError,
  } = useQuery({
    queryKey: ["course", id],
    queryFn: () => api.courses.get(id ?? ""),
    enabled: isEdit,
  });

  useEffect(() => {
    if (!course) return;
    setTitle(course.title);
    setSlug(course.slug);
    setDescription(course.description);
    setOverview(course.overview ?? "");
    setObjectives(course.objectives.join("\n"));
    setPrerequisites(course.prerequisites.join("\n"));
    setMethodology(course.methodology.join("\n"));
    setAudience(course.audience ?? "");
    setLevel(course.level);
    setDurationHours(course.durationHours);
    setPriceEuros(course.priceCents / 100);
    setPublished(course.published);
    setAgenda(course.agenda);
  }, [course]);

  const save = useMutation({
    mutationFn: (data: CourseInput) =>
      isEdit ? api.courses.update(id, data) : api.courses.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["courses", "all"] });
      if (isEdit) queryClient.invalidateQueries({ queryKey: ["course", id] });
      navigate("/admin/courses");
    },
    onError: (e: Error) => setErrorMessage(e.message),
  });

  function updateAgendaItem(index: number, patch: Partial<AgendaItem>) {
    setAgenda((prev) =>
      prev.map((item, i) => (i === index ? { ...item, ...patch } : item)),
    );
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setErrorMessage(null);
    save.mutate({
      title,
      slug,
      description,
      overview: overview.trim() || null,
      objectives: toLines(objectives),
      prerequisites: toLines(prerequisites),
      methodology: toLines(methodology),
      audience: audience.trim() || null,
      agenda,
      level,
      durationHours,
      priceCents: Math.round(priceEuros * 100),
      published,
    });
  }

  if (isEdit && isLoadingCourse)
    return <p className="text-ink-muted">{de.common.loading}</p>;
  if (isEdit && loadError)
    return (
      <p className="text-brand-red">
        {de.common.loadError}: {loadError.message}
      </p>
    );

  return (
    <div className="max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold text-ink">
        {isEdit ? de.admin.editCourse : de.admin.newCourse}
      </h1>

      {errorMessage && (
        <p className="mb-4 rounded-xs bg-brand-red/10 px-3 py-2 text-sm text-brand-red">
          {errorMessage}
        </p>
      )}

      <form onSubmit={handleSubmit} className="grid gap-4">
        <div>
          <label htmlFor="title" className={labelClass}>
            {de.admin.fields.title}
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className={`mt-1 ${inputClass}`}
          />
        </div>

        <div>
          <label htmlFor="slug" className={labelClass}>
            {de.admin.fields.slug}
          </label>
          <input
            id="slug"
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            required
            pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
            className={`mt-1 ${inputClass}`}
          />
          <p className="mt-1 text-xs text-ink-muted">{de.admin.slugHint}</p>
        </div>

        <div>
          <label htmlFor="description" className={labelClass}>
            {de.admin.fields.description}
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            required
            className={`mt-1 ${inputClass}`}
          />
        </div>

        <div>
          <label htmlFor="overview" className={labelClass}>
            {de.admin.fields.overview}
          </label>
          <textarea
            id="overview"
            value={overview}
            onChange={(e) => setOverview(e.target.value)}
            rows={8}
            className={`mt-1 font-mono ${inputClass}`}
          />
          <p className="mt-1 text-xs text-ink-muted">{de.admin.overviewHint}</p>
        </div>

        <div>
          <label htmlFor="objectives" className={labelClass}>
            {de.admin.fields.objectives}
          </label>
          <textarea
            id="objectives"
            value={objectives}
            onChange={(e) => setObjectives(e.target.value)}
            rows={4}
            className={`mt-1 ${inputClass}`}
          />
        </div>

        <div>
          <label htmlFor="prerequisites" className={labelClass}>
            {de.admin.fields.prerequisites}
          </label>
          <textarea
            id="prerequisites"
            value={prerequisites}
            onChange={(e) => setPrerequisites(e.target.value)}
            rows={3}
            className={`mt-1 ${inputClass}`}
          />
        </div>

        <div>
          <label htmlFor="methodology" className={labelClass}>
            {de.admin.fields.methodology}
          </label>
          <textarea
            id="methodology"
            value={methodology}
            onChange={(e) => setMethodology(e.target.value)}
            rows={4}
            className={`mt-1 ${inputClass}`}
          />
        </div>

        <div>
          <label htmlFor="audience" className={labelClass}>
            {de.admin.fields.audience}
          </label>
          <input
            id="audience"
            type="text"
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            className={`mt-1 ${inputClass}`}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="level" className={labelClass}>
              {de.admin.fields.level}
            </label>
            <select
              id="level"
              value={level}
              onChange={(e) => setLevel(e.target.value as CourseLevel)}
              className={`mt-1 ${inputClass}`}
            >
              {levels.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {levelLabel[lvl]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="durationHours" className={labelClass}>
              {de.admin.fields.durationHours}
            </label>
            <input
              id="durationHours"
              type="number"
              min={0}
              value={durationHours}
              onChange={(e) => setDurationHours(Number(e.target.value))}
              className={`mt-1 ${inputClass}`}
            />
          </div>

          <div>
            <label htmlFor="priceEuros" className={labelClass}>
              {de.admin.fields.priceEuros}
            </label>
            <input
              id="priceEuros"
              type="number"
              min={0}
              step="0.01"
              value={priceEuros}
              onChange={(e) => setPriceEuros(Number(e.target.value))}
              className={`mt-1 ${inputClass}`}
            />
          </div>
        </div>

        <label className="flex items-center gap-2 text-sm text-ink">
          <input
            type="checkbox"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
            className="h-4 w-4 rounded-xs border-line"
          />
          {de.admin.fields.published}
        </label>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-ink">
              {de.admin.fields.agenda}
            </h2>
            <button
              type="button"
              onClick={() =>
                setAgenda((prev) => [...prev, { time: "", title: "" }])
              }
              className={buttonClass("outline", "px-3 py-1.5 text-xs")}
            >
              {de.admin.fields.addAgendaItem}
            </button>
          </div>

          {agenda.length === 0 ? (
            <p className="text-sm text-ink-muted">{de.common.none}</p>
          ) : (
            <div className="grid gap-3">
              {agenda.map((item, index) => (
                <div
                  key={index}
                  className="grid gap-2 rounded-xs border border-line bg-surface p-3 sm:grid-cols-[6rem_1fr_1fr_auto]"
                >
                  <input
                    type="time"
                    value={item.time}
                    onChange={(e) =>
                      updateAgendaItem(index, { time: e.target.value })
                    }
                    aria-label={de.admin.fields.time}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) =>
                      updateAgendaItem(index, { title: e.target.value })
                    }
                    placeholder={de.admin.fields.itemTitle}
                    aria-label={de.admin.fields.itemTitle}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    value={item.description ?? ""}
                    onChange={(e) =>
                      updateAgendaItem(index, { description: e.target.value })
                    }
                    placeholder={de.admin.fields.itemDescription}
                    aria-label={de.admin.fields.itemDescription}
                    className={inputClass}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setAgenda((prev) => prev.filter((_, i) => i !== index))
                    }
                    className="rounded-xs border border-brand-red px-3 py-2 text-xs font-semibold text-brand-red hover:bg-brand-red/10 focus:outline-none focus:ring-2 focus:ring-brand-red"
                  >
                    {de.common.delete}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-2 flex items-center gap-3">
          <button
            type="submit"
            disabled={save.isPending}
            className={buttonClass("primary")}
          >
            {save.isPending ? de.common.saving : de.common.save}
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin/courses")}
            className={buttonClass("outline")}
          >
            {de.common.cancel}
          </button>
        </div>
      </form>
    </div>
  );
}
