import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { User } from "@its/shared";

import { AuthProvider, useAuth } from "./AuthContext";
import { api, setAuthToken, setUnauthorizedHandler } from "../api";

vi.mock("../api", () => ({
  api: {
    auth: {
      me: vi.fn(),
      login: vi.fn(),
      register: vi.fn(),
    },
  },
  setAuthToken: vi.fn(),
  setUnauthorizedHandler: vi.fn(),
}));

const mockedApi = vi.mocked(api, true);
const mockedSetAuthToken = vi.mocked(setAuthToken);
const mockedSetUnauthorizedHandler = vi.mocked(setUnauthorizedHandler);

const TOKEN_KEY = "its.token";

const learner: User = {
  id: "u1",
  email: "lisa@example.com",
  name: "Lisa Lernerin",
  role: "LEARNER",
  trainerId: null,
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
};

/** Exposes the context state and actions as plain DOM for assertions. */
function Probe() {
  const auth = useAuth();
  return (
    <div>
      <p data-testid="status">{auth.status}</p>
      <p data-testid="user">{auth.user?.name ?? "-"}</p>
      <button onClick={() => auth.login("lisa@example.com", "pw")}>
        login
      </button>
      <button onClick={() => auth.logout()}>logout</button>
    </div>
  );
}

function renderWithProvider() {
  const queryClient = new QueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Probe />
      </AuthProvider>
    </QueryClientProvider>,
  );
}

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
});

describe("AuthProvider", () => {
  it("is anonymous when no token is stored", async () => {
    renderWithProvider();
    await waitFor(() =>
      expect(screen.getByTestId("status")).toHaveTextContent("anonymous"),
    );
    expect(mockedApi.auth.me).not.toHaveBeenCalled();
  });

  it("re-hydrates the session from a stored token", async () => {
    localStorage.setItem(TOKEN_KEY, "stored-token");
    mockedApi.auth.me.mockResolvedValue(learner);

    renderWithProvider();
    expect(screen.getByTestId("status")).toHaveTextContent("loading");

    await waitFor(() =>
      expect(screen.getByTestId("status")).toHaveTextContent("authenticated"),
    );
    expect(screen.getByTestId("user")).toHaveTextContent("Lisa Lernerin");
    expect(mockedSetAuthToken).toHaveBeenCalledWith("stored-token");
  });

  it("drops an invalid stored token and becomes anonymous", async () => {
    localStorage.setItem(TOKEN_KEY, "expired-token");
    mockedApi.auth.me.mockRejectedValue(new Error("401"));

    renderWithProvider();
    await waitFor(() =>
      expect(screen.getByTestId("status")).toHaveTextContent("anonymous"),
    );
    expect(localStorage.getItem(TOKEN_KEY)).toBeNull();
    expect(mockedSetAuthToken).toHaveBeenLastCalledWith(null);
  });

  it("stores the token and user after login", async () => {
    mockedApi.auth.login.mockResolvedValue({
      token: "fresh-token",
      user: learner,
    });

    renderWithProvider();
    await waitFor(() =>
      expect(screen.getByTestId("status")).toHaveTextContent("anonymous"),
    );

    await userEvent.click(screen.getByRole("button", { name: "login" }));

    await waitFor(() =>
      expect(screen.getByTestId("status")).toHaveTextContent("authenticated"),
    );
    expect(mockedApi.auth.login).toHaveBeenCalledWith("lisa@example.com", "pw");
    expect(localStorage.getItem(TOKEN_KEY)).toBe("fresh-token");
    expect(mockedSetAuthToken).toHaveBeenLastCalledWith("fresh-token");
  });

  it("clears the session on logout", async () => {
    localStorage.setItem(TOKEN_KEY, "stored-token");
    mockedApi.auth.me.mockResolvedValue(learner);

    renderWithProvider();
    await waitFor(() =>
      expect(screen.getByTestId("status")).toHaveTextContent("authenticated"),
    );

    await userEvent.click(screen.getByRole("button", { name: "logout" }));

    expect(screen.getByTestId("status")).toHaveTextContent("anonymous");
    expect(screen.getByTestId("user")).toHaveTextContent("-");
    expect(localStorage.getItem(TOKEN_KEY)).toBeNull();
  });

  it("logs out when the API reports a 401", async () => {
    localStorage.setItem(TOKEN_KEY, "stored-token");
    mockedApi.auth.me.mockResolvedValue(learner);

    renderWithProvider();
    await waitFor(() =>
      expect(screen.getByTestId("status")).toHaveTextContent("authenticated"),
    );

    // Fire the handler AuthProvider registered for 401 responses.
    const handler = mockedSetUnauthorizedHandler.mock.calls.find(
      ([h]) => h !== null,
    )?.[0];
    expect(handler).toBeTruthy();
    act(() => handler?.());

    expect(screen.getByTestId("status")).toHaveTextContent("anonymous");
    expect(localStorage.getItem(TOKEN_KEY)).toBeNull();
  });

  it("useAuth throws outside of an AuthProvider", () => {
    // Silence React's error boundary logging for the expected throw.
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Probe />)).toThrow(
      "useAuth must be used within an AuthProvider",
    );
    spy.mockRestore();
  });
});
