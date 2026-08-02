import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { api, formatPrice, type CourseListItem } from "../../api";
import { Badge, buttonClass, levelBadgeClass } from "../../components/ui";
import { de, levelLabel } from "../../i18n/de";

export function AdminCoursesPage() {
  const queryClient = useQueryClient();

  const {
    data: courses,
    isPending,
    error,
  } = useQuery({
    queryKey: ["courses", "all"],
    queryFn: api.courses.listAll,
  });

  const togglePublish = useMutation({
    mutationFn: (course: CourseListItem) =>
      api.courses.update(course.id, { published: !course.published }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["courses", "all"] }),
  });

  const remove = useMutation({
    mutationFn: (id: string) => api.courses.remove(id),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["courses", "all"] }),
  });

  if (isPending) return <p className="text-ink-muted">{de.common.loading}</p>;
  if (error)
    return (
      <p className="text-brand-red">
        {de.common.loadError}: {error.message}
      </p>
    );

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-ink">{de.admin.courses}</h1>
        <Link to="/admin/courses/new" className={buttonClass("primary")}>
          {de.admin.newCourse}
        </Link>
      </div>

      {(remove.error ?? togglePublish.error) && (
        <p className="mb-4 rounded-xs bg-brand-red/10 px-3 py-2 text-sm text-brand-red">
          {(remove.error ?? togglePublish.error)?.message}
        </p>
      )}

      {courses.length === 0 ? (
        <p className="text-ink-muted">{de.admin.emptyCourses}</p>
      ) : (
        <div className="overflow-hidden rounded-xs border border-line bg-surface">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line text-left text-ink-muted">
                <th className="px-4 py-3 font-medium">
                  {de.admin.fields.title}
                </th>
                <th className="px-4 py-3 font-medium">
                  {de.admin.fields.level}
                </th>
                <th className="px-4 py-3 font-medium">
                  {de.admin.fields.priceEuros}
                </th>
                <th className="px-4 py-3 font-medium">
                  {de.admin.sessionsCount}
                </th>
                <th className="px-4 py-3 font-medium">
                  {de.admin.fields.published}
                </th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {courses.map((course) => (
                <tr key={course.id}>
                  <td className="px-4 py-3 font-medium text-ink">
                    {course.title}
                  </td>
                  <td className="px-4 py-3">
                    <Badge className={levelBadgeClass[course.level]}>
                      {levelLabel[course.level]}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-ink-muted">
                    {formatPrice(course.priceCents)}
                  </td>
                  <td className="px-4 py-3 text-ink-muted">
                    {course._count.sessions}
                  </td>
                  <td className="px-4 py-3">
                    {course.published ? (
                      <Badge className="bg-brand-green/15 text-brand-green-dark">
                        {de.admin.published}
                      </Badge>
                    ) : (
                      <Badge className="bg-line text-ink-muted">
                        {de.admin.draft}
                      </Badge>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={`/admin/courses/${course.id}`}
                        className={buttonClass(
                          "outline",
                          "px-3 py-1.5 text-xs",
                        )}
                      >
                        {de.common.edit}
                      </Link>
                      <button
                        type="button"
                        onClick={() => togglePublish.mutate(course)}
                        disabled={togglePublish.isPending}
                        className={buttonClass("book", "px-3 py-1.5 text-xs")}
                      >
                        {course.published
                          ? de.admin.unpublish
                          : de.admin.publish}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(de.common.confirmDelete))
                            remove.mutate(course.id);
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
