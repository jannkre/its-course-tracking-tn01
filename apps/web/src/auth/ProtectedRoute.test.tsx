import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import type { User } from "@its/shared";

import { ProtectedRoute } from "./ProtectedRoute";
import { useAuth } from "./AuthContext";
import { de } from "../i18n/de";

vi.mock("./AuthContext", () => ({
  useAuth: vi.fn(),
}));

const mockedUseAuth = vi.mocked(useAuth);

function makeUser(role: User["role"]): User {
  return {
    id: "u1",
    email: "test@example.com",
    name: "Test User",
    role,
    trainerId: null,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  };
}

function mockAuth(overrides: Partial<ReturnType<typeof useAuth>>) {
  mockedUseAuth.mockReturnValue({
    user: null,
    status: "anonymous",
    isAdmin: false,
    isTrainer: false,
    isLearner: false,
    login: vi.fn(),
    register: vi.fn(),
    logout: vi.fn(),
    ...overrides,
  });
}

function LoginProbe() {
  const location = useLocation();
  return <p>Login-Seite {location.search}</p>;
}

function renderAt(path: string, roles?: User["role"][]) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/login" element={<LoginProbe />} />
        <Route
          path="*"
          element={
            <ProtectedRoute roles={roles}>
              <p>Geschützter Inhalt</p>
            </ProtectedRoute>
          }
        />
      </Routes>
    </MemoryRouter>,
  );
}

describe("ProtectedRoute", () => {
  it("shows a loading message while the session is hydrating", () => {
    mockAuth({ status: "loading" });
    renderAt("/konto");
    expect(screen.getByText(de.common.loading)).toBeInTheDocument();
  });

  it("redirects anonymous users to /login with a redirect param", () => {
    mockAuth({ status: "anonymous" });
    renderAt("/konto?tab=daten");
    const redirect = encodeURIComponent("/konto?tab=daten");
    expect(
      screen.getByText(`Login-Seite ?redirect=${redirect}`),
    ).toBeInTheDocument();
    expect(screen.queryByText("Geschützter Inhalt")).not.toBeInTheDocument();
  });

  it("renders children for an authenticated user", () => {
    mockAuth({ status: "authenticated", user: makeUser("LEARNER") });
    renderAt("/konto");
    expect(screen.getByText("Geschützter Inhalt")).toBeInTheDocument();
  });

  it("renders children when the user's role is allowed", () => {
    mockAuth({
      status: "authenticated",
      user: makeUser("ADMIN"),
      isAdmin: true,
    });
    renderAt("/admin", ["ADMIN"]);
    expect(screen.getByText("Geschützter Inhalt")).toBeInTheDocument();
  });

  it("shows the 403 view when the user's role is not allowed", () => {
    mockAuth({ status: "authenticated", user: makeUser("LEARNER") });
    renderAt("/admin", ["ADMIN", "TRAINER"]);
    expect(screen.getByText(de.forbidden.title)).toBeInTheDocument();
    expect(screen.getByText(de.forbidden.body)).toBeInTheDocument();
    expect(screen.queryByText("Geschützter Inhalt")).not.toBeInTheDocument();
  });
});
