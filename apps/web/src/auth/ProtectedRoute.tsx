import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import type { UserRole } from "@its/shared";
import { useAuth } from "./AuthContext";
import { de } from "../i18n/de";

type Props = {
  children: ReactNode;
  /** When set, the user's role must be included or a 403 view is shown. */
  roles?: UserRole[];
};

export function ProtectedRoute({ children, roles }: Props) {
  const { user, status } = useAuth();
  const location = useLocation();

  if (status === "loading") {
    return <p className="text-ink-muted">{de.common.loading}</p>;
  }

  if (!user) {
    const redirect = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/login?redirect=${redirect}`} replace />;
  }

  if (roles && !roles.includes(user.role)) {
    return (
      <div className="mx-auto max-w-md rounded-xs border border-line bg-surface p-6 text-center">
        <h1 className="text-lg font-semibold text-ink">{de.forbidden.title}</h1>
        <p className="mt-2 text-sm text-ink-muted">{de.forbidden.body}</p>
      </div>
    );
  }

  return <>{children}</>;
}
