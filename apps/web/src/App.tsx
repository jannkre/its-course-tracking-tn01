import { Link, NavLink, Route, Routes } from "react-router-dom";
import { useAuth } from "./auth/AuthContext";
import { ProtectedRoute } from "./auth/ProtectedRoute";
import { buttonClass } from "./components/ui";
import { de } from "./i18n/de";
import { CatalogPage } from "./pages/CatalogPage";
import { CourseDetailPage } from "./pages/CourseDetailPage";
import { MyBookingsPage } from "./pages/MyBookingsPage";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { AccountPage } from "./pages/AccountPage";
import { aboutNav } from "./pages/about/aboutNav";
import { AboutCompanyPage } from "./pages/about/AboutCompanyPage";
import { AboutContactsPage } from "./pages/about/AboutContactsPage";
import { AboutPartnersPage } from "./pages/about/AboutPartnersPage";
import { AboutLocationsPage } from "./pages/about/AboutLocationsPage";
import { AboutHotelsPage } from "./pages/about/AboutHotelsPage";
import { AboutTrainersPage } from "./pages/about/AboutTrainersPage";
import { AboutJobsPage } from "./pages/about/AboutJobsPage";
import { AboutNewsPage } from "./pages/about/AboutNewsPage";
import { AboutPrinciplesPage } from "./pages/about/AboutPrinciplesPage";
import { AboutStudentsPage } from "./pages/about/AboutStudentsPage";
import { AboutMyAccountPage } from "./pages/about/AboutMyAccountPage";
import { AboutBlogPage } from "./pages/about/AboutBlogPage";
import { AdminDashboardPage } from "./pages/admin/AdminDashboardPage";
import { AdminCoursesPage } from "./pages/admin/AdminCoursesPage";
import { AdminCourseFormPage } from "./pages/admin/AdminCourseFormPage";
import { AdminSessionsPage } from "./pages/admin/AdminSessionsPage";
import { AdminTrainersPage } from "./pages/admin/AdminTrainersPage";
import { TrainerDashboardPage } from "./pages/trainer/TrainerDashboardPage";
import { TrainerRosterPage } from "./pages/trainer/TrainerRosterPage";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-xs px-3 py-2 text-sm font-medium ${
    isActive
      ? "bg-accent-soft text-brand-blue"
      : "text-ink hover:bg-accent-soft hover:text-brand-blue"
  }`;

/**
 * "Über uns" header entry with a hover/focus dropdown of the section pages.
 * CSS-driven (group-hover / focus-within) so it stays keyboard accessible.
 */
function AboutMenu() {
  return (
    <div className="group relative">
      <NavLink
        to="/ueber-uns"
        className={({ isActive }) =>
          `${navLinkClass({ isActive })} inline-flex items-center gap-1`
        }
      >
        {de.nav.about}
        <span aria-hidden className="text-[10px]">
          ▾
        </span>
      </NavLink>
      <div className="invisible absolute left-0 top-full z-20 w-64 pt-1 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        <ul className="rounded-xs border border-line bg-surface py-1 shadow-lg">
          {aboutNav.map((item) => (
            <li key={item.to}>
              {item.external ? (
                <a
                  href={item.to}
                  target="_blank"
                  rel="noreferrer"
                  className="block px-4 py-2 text-sm text-ink hover:bg-accent-soft hover:text-brand-blue"
                >
                  {item.label} <span aria-hidden>↗</span>
                </a>
              ) : (
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `block px-4 py-2 text-sm ${
                      isActive
                        ? "bg-accent-soft font-semibold text-brand-blue"
                        : "text-ink hover:bg-accent-soft hover:text-brand-blue"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function HeaderNav() {
  const { user, isAdmin, isTrainer, isLearner, logout } = useAuth();

  return (
    <nav className="flex items-center gap-2">
      <NavLink to="/" end className={navLinkClass}>
        {de.nav.catalog}
      </NavLink>
      <AboutMenu />
      {isLearner && (
        <NavLink to="/bookings" className={navLinkClass}>
          {de.nav.myBookings}
        </NavLink>
      )}
      {isAdmin && (
        <NavLink to="/admin" className={navLinkClass}>
          {de.nav.admin}
        </NavLink>
      )}
      {isTrainer && (
        <NavLink to="/trainer" className={navLinkClass}>
          {de.nav.trainer}
        </NavLink>
      )}
      {user ? (
        <>
          <NavLink to="/account" className={navLinkClass}>
            {de.nav.account}
          </NavLink>
          <button
            type="button"
            onClick={logout}
            className="rounded-xs px-3 py-2 text-sm font-medium text-ink hover:bg-accent-soft hover:text-brand-blue"
          >
            {de.nav.logout}
          </button>
        </>
      ) : (
        <>
          <NavLink to="/login" className={navLinkClass}>
            {de.nav.login}
          </NavLink>
          <NavLink to="/register" className={buttonClass("primary")}>
            {de.nav.register}
          </NavLink>
        </>
      )}
    </nav>
  );
}

export function App() {
  return (
    <div className="flex min-h-screen flex-col bg-page text-ink">
      <div className="h-1.5 bg-brand-blue-dark" />
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3">
          <Link to="/" className="flex items-center gap-2">
            <span
              aria-hidden
              className="inline-block h-7 w-1.5 rounded-xs bg-brand-orange"
            />
            <span className="flex flex-col leading-tight">
              <span className="text-lg font-bold text-brand-blue">
                {de.appName}
              </span>
              <span className="text-[11px] font-semibold tracking-wide text-ink-muted uppercase">
                {de.tagline}
              </span>
            </span>
          </Link>
          <HeaderNav />
        </div>
        <div className="border-t border-line bg-surface-muted">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-6 px-4 py-1.5 text-xs text-ink-muted">
            <a
              href={`tel:${de.contact.phone.replace(/\s/g, "")}`}
              className="hover:text-brand-blue"
            >
              <span aria-hidden>☎</span> {de.contact.phone}
            </a>
            <a
              href={`mailto:${de.contact.email}`}
              className="hover:text-brand-blue"
            >
              <span aria-hidden>✉</span> {de.contact.email}
            </a>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl grow px-4 py-8">
        <Routes>
          <Route path="/" element={<CatalogPage />} />
          <Route path="/courses/:slug" element={<CourseDetailPage />} />
          <Route path="/ueber-uns" element={<AboutCompanyPage />} />
          <Route
            path="/ueber-uns/ansprechpartner"
            element={<AboutContactsPage />}
          />
          <Route
            path="/ueber-uns/partnerschaften"
            element={<AboutPartnersPage />}
          />
          <Route path="/ueber-uns/standorte" element={<AboutLocationsPage />} />
          <Route path="/ueber-uns/hotels" element={<AboutHotelsPage />} />
          <Route path="/ueber-uns/trainer" element={<AboutTrainersPage />} />
          <Route path="/ueber-uns/jobs" element={<AboutJobsPage />} />
          <Route path="/ueber-uns/aktuelles" element={<AboutNewsPage />} />
          <Route
            path="/ueber-uns/grundsaetze"
            element={<AboutPrinciplesPage />}
          />
          <Route path="/ueber-uns/studenten" element={<AboutStudentsPage />} />
          <Route
            path="/ueber-uns/mein-account"
            element={<AboutMyAccountPage />}
          />
          <Route path="/ueber-uns/wissensblog" element={<AboutBlogPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/bookings"
            element={
              <ProtectedRoute roles={["LEARNER"]}>
                <MyBookingsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/account"
            element={
              <ProtectedRoute>
                <AccountPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute roles={["ADMIN"]}>
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/courses"
            element={
              <ProtectedRoute roles={["ADMIN"]}>
                <AdminCoursesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/courses/new"
            element={
              <ProtectedRoute roles={["ADMIN"]}>
                <AdminCourseFormPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/courses/:id"
            element={
              <ProtectedRoute roles={["ADMIN"]}>
                <AdminCourseFormPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/sessions"
            element={
              <ProtectedRoute roles={["ADMIN"]}>
                <AdminSessionsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/trainers"
            element={
              <ProtectedRoute roles={["ADMIN"]}>
                <AdminTrainersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/trainer"
            element={
              <ProtectedRoute roles={["TRAINER"]}>
                <TrainerDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/trainer/sessions/:id"
            element={
              <ProtectedRoute roles={["TRAINER"]}>
                <TrainerRosterPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
      <footer className="mt-12 bg-brand-blue-dark text-white/90">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-md">
            <p className="text-sm font-bold">{de.appName}</p>
            <p className="mt-1 text-xs text-white/70">{de.footer.blurb}</p>
          </div>
          <nav className="flex flex-wrap gap-4 text-xs">
            <a href={`mailto:${de.contact.email}`} className="hover:text-white">
              {de.footer.contact}
            </a>
            <span className="text-white/40" aria-hidden>
              ·
            </span>
            <span>{de.footer.imprint}</span>
            <span className="text-white/40" aria-hidden>
              ·
            </span>
            <span>{de.footer.privacy}</span>
          </nav>
        </div>
        <div className="border-t border-white/10">
          <p className="mx-auto max-w-6xl px-4 py-3 text-xs text-white/60">
            {de.footer.rights}
          </p>
        </div>
      </footer>
    </div>
  );
}
