import { useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { buttonClass } from "../components/ui";
import { de } from "../i18n/de";

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const redirect = params.get("redirect") ?? "/";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await register(email, name, password);
      navigate(redirect, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : de.common.loadError);
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-sm">
      <h1 className="mb-6 text-2xl font-bold">{de.auth.registerTitle}</h1>
      <form onSubmit={onSubmit} className="grid gap-4">
        <label className="grid gap-1 text-sm font-medium text-ink">
          {de.auth.name}
          <input
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-xs border border-line px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-brand-blue"
          />
        </label>
        <label className="grid gap-1 text-sm font-medium text-ink">
          {de.auth.email}
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-xs border border-line px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-brand-blue"
          />
        </label>
        <label className="grid gap-1 text-sm font-medium text-ink">
          {de.auth.password}
          <input
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-xs border border-line px-3 py-2 text-sm focus:border-brand-blue focus:outline-none focus:ring-brand-blue"
          />
          <span className="text-xs font-normal text-ink-muted">
            {de.auth.passwordHint}
          </span>
        </label>
        {error && (
          <p className="rounded-xs bg-brand-red/10 px-3 py-2 text-sm text-brand-red">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={submitting}
          className={buttonClass("primary", "w-full")}
        >
          {submitting ? de.auth.registering : de.auth.registerCta}
        </button>
      </form>
      <p className="mt-4 text-sm text-ink-muted">
        {de.auth.haveAccount}{" "}
        <Link
          to={`/login?redirect=${encodeURIComponent(redirect)}`}
          className="font-medium text-brand-blue hover:text-brand-blue-light"
        >
          {de.auth.toLogin}
        </Link>
      </p>
    </div>
  );
}
